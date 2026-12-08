/*
 * Rainbow Balloon Pop (2D version): an original Little Kidz Academy game for ages 2–4.
 * Used automatically on devices without WebGL 2; the main version is js/game3d.js.
 * ---------------------------------------------------------------------------
 * Children pop the balloons that match the color shown at the top. Every color
 * also has its own symbol (red heart, orange triangle, yellow star, green square,
 * blue circle, purple diamond), so the game can be played without relying on
 * color vision alone. Six rounds build a rainbow, one color at a time.
 *
 * Privacy: no network requests, no cookies or browser storage, no personal
 * information, no permissions. Everything runs on the device.
 *
 * Little Kidz Academy player integration: listens for
 *   { source: 'lka-player', type: 'sound', soundOn: true | false }
 * from the parent window. Restart and full screen are handled by the player.
 */
;(function () {
  'use strict'

  var Sound = window.RBPSound
  var canvas = document.getElementById('game')
  var ctx = canvas.getContext('2d')
  var statusEl = document.getElementById('status')
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var FONT = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", "Trebuchet MS", system-ui, sans-serif'
  var THUMBNAIL_MODE = window.RBP_MODE === 'thumbnail'

  var COLORS = [
    { name: 'red', fill: '#EF4444', dark: '#B91C1C', light: '#FECACA', text: '#C81E1E', emblem: 'heart', mark: '#FFFFFF', note: 523.25 },
    { name: 'orange', fill: '#F97316', dark: '#C2410C', light: '#FED7AA', text: '#C2410C', emblem: 'triangle', mark: '#FFFFFF', note: 587.33 },
    { name: 'yellow', fill: '#FACC15', dark: '#CA8A04', light: '#FEF9C3', text: '#A16207', emblem: 'star', mark: '#92400E', note: 659.25 },
    { name: 'green', fill: '#22C55E', dark: '#15803D', light: '#BBF7D0', text: '#15803D', emblem: 'square', mark: '#FFFFFF', note: 783.99 },
    { name: 'blue', fill: '#3B82F6', dark: '#1D4ED8', light: '#BFDBFE', text: '#1D4ED8', emblem: 'circle', mark: '#FFFFFF', note: 880 },
    { name: 'purple', fill: '#A855F7', dark: '#7E22CE', light: '#E9D5FF', text: '#7E22CE', emblem: 'diamond', mark: '#FFFFFF', note: 1046.5 },
  ]
  var POPS_PER_ROUND = 3
  var COUNT_WORDS = ['One!', 'Two!', 'Three!']
  var PRAISE = ['Great job!', 'Hooray!', 'Wonderful!', 'Super!', 'Amazing!', 'Yay!']
  var RISE_SECONDS = reduceMotion ? 15 : 10
  var HINT_AFTER_SECONDS = 7

  // ---- state -----------------------------------------------------------------
  var W = 0
  var H = 0
  var topBar = 60
  var radius = 40
  var lanes = 4
  var state = 'title' // title | playing | roundEnd | finale
  var round = 0
  var pops = 0
  var completed = []
  var distractors = []
  var stateTime = 0
  var sinceProgress = 0
  var wrongTaps = 0
  var balloons = []
  var particles = []
  var clouds = []
  var focused = null
  var usingKeyboard = false
  var running = true
  var lastFrame = 0
  var started = false
  var promptRect = null
  var playAgainRect = null
  var clock = 0

  var embedded = true
  try {
    embedded = window.self !== window.top
  } catch (e) {
    embedded = true
  }

  // ---- helpers ---------------------------------------------------------------
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v))
  }
  function rand(lo, hi) {
    return lo + Math.random() * (hi - lo)
  }
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)]
  }
  function target() {
    return COLORS[round]
  }
  function announce(text) {
    if (statusEl) statusEl.textContent = text
  }
  function font(size, weight) {
    return (weight || 800) + ' ' + Math.round(size) + 'px ' + FONT
  }
  function roundRectPath(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2)
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()
  }
  function fitFont(text, maxWidth, size, weight) {
    ctx.font = font(size, weight)
    var w = ctx.measureText(text).width
    if (w > maxWidth) size = Math.max(10, (size * maxWidth) / w)
    return size
  }

  // ---- layout ----------------------------------------------------------------
  function layout(width, height) {
    W = width || window.innerWidth
    H = height || window.innerHeight
    var dpr = THUMBNAIL_MODE ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    topBar = clamp(H * 0.2, 58, 120)
    var newLanes = clamp(Math.floor(W / 125), 3, 6)
    radius = clamp(Math.min(W / (newLanes * 2.5), (H - topBar) / 4.2), 32, 78)
    if (newLanes !== lanes) {
      lanes = newLanes
      if (balloons.length && state !== 'roundEnd') fillBalloons(true)
    }
    if (!clouds.length) {
      for (var i = 0; i < 4; i++) clouds.push({ x: rand(0, 1), y: rand(0.12, 0.55), s: rand(0.7, 1.2), v: rand(0.006, 0.012) })
    }
  }

  // ---- balloons --------------------------------------------------------------
  function laneX(b) {
    var sway = reduceMotion ? 0 : Math.sin(clock * 0.8 + b.phase) * radius * 0.22
    return ((b.lane + 0.5) * W) / lanes + sway
  }

  function riseSpeed() {
    return (H + radius * 3) / (RISE_SECONDS * rand(0.85, 1.15))
  }

  function chooseColor(forBalloon) {
    if (state === 'title' || state === 'finale') return pick(COLORS)
    var t = target()
    var floating = balloons.filter(function (b) {
      return b !== forBalloon && b.state !== 'gone' && b.state !== 'popped' && b.color === t
    }).length
    var needed = Math.min(2, lanes - 1)
    if (floating < needed) return t
    return Math.random() < 0.3 ? t : pick(distractors)
  }

  function resetBalloon(b, initial) {
    b.state = 'float'
    b.color = chooseColor(b)
    b.speed = riseSpeed()
    b.phase = rand(0, Math.PI * 2)
    b.wiggle = 0
    b.respawn = 0
    b.y = initial ? H - (H - topBar) * rand(0.05, 0.55) : H + radius * rand(1.2, 1.7)
  }

  function fillBalloons(initial) {
    balloons = []
    focused = null
    for (var i = 0; i < lanes; i++) {
      var b = { lane: i }
      balloons.push(b)
      resetBalloon(b, initial)
    }
  }

  function poppable() {
    return balloons.filter(function (b) {
      return b.state === 'float' || b.state === 'wiggle'
    })
  }

  function balloonAt(x, y) {
    for (var i = balloons.length - 1; i >= 0; i--) {
      var b = balloons[i]
      if (b.state !== 'float' && b.state !== 'wiggle') continue
      var dx = (x - laneX(b)) / (radius * 1.25)
      var dy = (y - b.y) / (radius * 1.45)
      if (dx * dx + dy * dy <= 1) return b
    }
    return null
  }

  // ---- game flow -------------------------------------------------------------
  function startRound() {
    state = 'playing'
    stateTime = 0
    pops = 0
    sinceProgress = 0
    wrongTaps = 0
    var others = COLORS.filter(function (c) {
      return c !== target()
    })
    var count = round < 2 ? 1 : round < 4 ? 2 : 3
    distractors = others.sort(function () {
      return Math.random() - 0.5
    }).slice(0, count)
    fillBalloons(true)
    var line = 'Pop the ' + target().name + ' balloons!'
    Sound.say(line)
    announce(line)
  }

  function restart() {
    round = 0
    completed = []
    particles = []
    if (started) startRound()
    else {
      state = 'title'
      fillBalloons(true)
    }
  }

  function begin() {
    started = true
    Sound.unlock()
    restart()
  }

  function endRound() {
    state = 'roundEnd'
    stateTime = 0
    completed[round] = true
    focused = null
    Sound.celebrate()
    var line = pick(PRAISE) + ' You found ' + target().name + '!'
    Sound.say(line)
    announce(line)
    balloons.forEach(function (b) {
      if (b.state === 'float' || b.state === 'wiggle') b.state = 'leaving'
    })
  }

  function startFinale() {
    state = 'finale'
    stateTime = 0
    fillBalloons(false)
    Sound.finale()
    var line = 'You did it! You know all the rainbow colors!'
    Sound.say(line)
    announce(line + ' Pop balloons for fun, or press Play again.')
  }

  function burst(x, y, color) {
    var count = reduceMotion ? 6 : 16
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + rand(-0.2, 0.2)
      var speed = radius * rand(1.5, 3.2) * (reduceMotion ? 0.5 : 1)
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - radius,
        life: 0,
        max: rand(0.7, 1.1),
        size: radius * rand(0.1, 0.18),
        color: i % 3 === 0 ? '#FFFFFF' : color.fill,
        shape: i % 4 === 0 ? 'star' : 'dot',
      })
    }
  }

  function popBalloon(b) {
    var x = laneX(b)
    b.state = 'popped'
    b.respawn = 0.7
    if (focused === b) focused = null
    burst(x, b.y, b.color)
    Sound.pop(b.color.note)
  }

  function press(b) {
    if (!b) return
    if (state === 'title') return
    if (state === 'finale') {
      popBalloon(b)
      Sound.say(b.color.name + '!')
      return
    }
    if (state !== 'playing') return
    if (b.color === target()) {
      popBalloon(b)
      pops++
      sinceProgress = 0
      wrongTaps = 0
      Sound.correct(pops)
      if (pops >= POPS_PER_ROUND) {
        endRound()
      } else {
        Sound.say(COUNT_WORDS[pops - 1])
        announce(COUNT_WORDS[pops - 1] + ' ' + (POPS_PER_ROUND - pops) + ' more ' + target().name + ' to go.')
      }
    } else {
      b.state = 'wiggle'
      b.wiggle = 0.6
      wrongTaps++
      Sound.gentleNo()
      var line = "That's " + b.color.name + '. Find ' + target().name + '!'
      Sound.say(line)
      announce(line)
    }
  }

  function repeatPrompt() {
    if (state !== 'playing') return
    var line = 'Pop the ' + target().name + ' balloons!'
    Sound.say(line)
    announce(line)
  }

  // ---- input -----------------------------------------------------------------
  function inRect(x, y, r) {
    return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h
  }

  canvas.addEventListener('pointerdown', function (event) {
    event.preventDefault()
    usingKeyboard = false
    var rect = canvas.getBoundingClientRect()
    var x = event.clientX - rect.left
    var y = event.clientY - rect.top
    Sound.unlock()
    if (state === 'title') return begin()
    if (state === 'finale' && inRect(x, y, playAgainRect)) return restart()
    if (state === 'playing' && inRect(x, y, promptRect)) return repeatPrompt()
    press(balloonAt(x, y))
  })

  window.addEventListener('keydown', function (event) {
    if (event.target && event.target.closest && event.target.closest('button')) return
    var key = event.key
    var activate = key === 'Enter' || key === ' ' || key === 'Spacebar'
    var move = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 0
    if (!activate && !move) return
    event.preventDefault()
    usingKeyboard = true
    Sound.unlock()
    if (state === 'title') {
      if (activate) begin()
      return
    }
    var list = poppable().sort(function (a, b) {
      return laneX(a) - laneX(b)
    })
    if (move) {
      if (!list.length) return
      var index = list.indexOf(focused)
      focused = list[(index + move + list.length) % list.length]
      announce(focused.color.name + ' balloon')
      return
    }
    if (state === 'finale' && !focused) return restart()
    if (focused && list.indexOf(focused) !== -1) press(focused)
    else if (state === 'playing') repeatPrompt()
  })

  // Sound messages from the Little Kidz Academy player (iframe parent).
  window.addEventListener('message', function (event) {
    if (event.source !== window.parent) return
    var msg = event.data
    if (msg && msg.source === 'lka-player' && msg.type === 'sound' && typeof msg.soundOn === 'boolean') {
      Sound.setEnabled(msg.soundOn)
      syncSoundButton()
    }
  })

  // Standalone controls (hidden inside the Little Kidz Academy player).
  var controls = document.getElementById('controls')
  var soundButton = document.getElementById('btn-sound')
  function syncSoundButton() {
    var on = Sound.isEnabled()
    soundButton.setAttribute('aria-pressed', String(on))
    soundButton.setAttribute('aria-label', on ? 'Sound on' : 'Sound off')
    soundButton.title = on ? 'Sound on' : 'Sound off'
  }
  if (!embedded && !THUMBNAIL_MODE) {
    controls.hidden = false
    soundButton.addEventListener('click', function () {
      Sound.unlock()
      Sound.setEnabled(!Sound.isEnabled())
      syncSoundButton()
    })
    document.getElementById('btn-restart').addEventListener('click', function () {
      Sound.unlock()
      if (!started) begin()
      else restart()
    })
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      running = false
      Sound.suspend()
    } else if (!running) {
      running = true
      Sound.resume()
      lastFrame = performance.now()
      requestAnimationFrame(loop)
    }
  })

  window.addEventListener('resize', function () {
    layout()
  })

  // ---- update ----------------------------------------------------------------
  function update(dt) {
    clock += dt
    stateTime += dt
    if (state === 'playing') sinceProgress += dt

    clouds.forEach(function (c) {
      c.x += c.v * dt * (reduceMotion ? 0.4 : 1)
      if (c.x > 1.25) c.x = -0.25
    })

    balloons.forEach(function (b) {
      if (b.state === 'popped') {
        b.respawn -= dt
        if (b.respawn <= 0 && (state === 'playing' || state === 'finale' || state === 'title')) resetBalloon(b, false)
        return
      }
      if (b.state === 'gone') return
      var speed = b.state === 'leaving' ? b.speed * (reduceMotion ? 1.5 : 3) : b.speed
      b.y -= speed * dt
      if (b.state === 'wiggle') {
        b.wiggle -= dt
        if (b.wiggle <= 0) b.state = 'float'
      }
      if (b.y < -radius * 2.8) {
        if (b.state === 'leaving') b.state = 'gone'
        else {
          if (focused === b) focused = null
          resetBalloon(b, false)
        }
      }
    })

    particles = particles.filter(function (p) {
      p.life += dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vy += radius * 4 * dt
      p.vx *= 0.98
      return p.life < p.max
    })

    if (state === 'roundEnd' && stateTime > 2.6) {
      round++
      if (round >= COLORS.length) startFinale()
      else startRound()
    }
  }

  // ---- drawing ---------------------------------------------------------------
  function drawEmblem(kind, x, y, s, fill) {
    ctx.fillStyle = fill
    ctx.beginPath()
    if (kind === 'heart') {
      ctx.moveTo(x, y + s * 0.8)
      ctx.bezierCurveTo(x - s * 1.25, y - s * 0.05, x - s * 0.55, y - s * 1.05, x, y - s * 0.38)
      ctx.bezierCurveTo(x + s * 0.55, y - s * 1.05, x + s * 1.25, y - s * 0.05, x, y + s * 0.8)
    } else if (kind === 'triangle') {
      ctx.moveTo(x, y - s * 0.85)
      ctx.lineTo(x + s * 0.92, y + s * 0.7)
      ctx.lineTo(x - s * 0.92, y + s * 0.7)
    } else if (kind === 'star') {
      for (var i = 0; i < 10; i++) {
        var a = -Math.PI / 2 + (i * Math.PI) / 5
        var r = i % 2 ? s * 0.45 : s
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
      }
    } else if (kind === 'square') {
      roundRectPath(x - s * 0.72, y - s * 0.72, s * 1.44, s * 1.44, s * 0.22)
    } else if (kind === 'circle') {
      ctx.arc(x, y, s * 0.75, 0, Math.PI * 2)
    } else if (kind === 'diamond') {
      ctx.moveTo(x, y - s)
      ctx.lineTo(x + s * 0.72, y)
      ctx.lineTo(x, y + s)
      ctx.lineTo(x - s * 0.72, y)
    }
    ctx.closePath()
    ctx.fill()
  }

  function drawBalloon(x, y, r, color, rotation, alpha) {
    var ry = r * 1.18
    ctx.save()
    ctx.translate(x, y)
    if (rotation) ctx.rotate(rotation)
    ctx.globalAlpha *= alpha == null ? 1 : alpha

    ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)'
    ctx.lineWidth = Math.max(1.5, r * 0.045)
    ctx.beginPath()
    ctx.moveTo(0, ry + r * 0.12)
    ctx.bezierCurveTo(r * 0.28, ry + r * 0.5, -r * 0.28, ry + r * 0.9, r * 0.06, ry + r * 1.35)
    ctx.stroke()

    ctx.fillStyle = color.dark
    ctx.beginPath()
    ctx.moveTo(-r * 0.13, ry + r * 0.15)
    ctx.lineTo(r * 0.13, ry + r * 0.15)
    ctx.lineTo(0, ry - r * 0.05)
    ctx.closePath()
    ctx.fill()

    var g = ctx.createRadialGradient(-r * 0.35, -ry * 0.4, r * 0.08, 0, 0, r * 1.25)
    g.addColorStop(0, color.light)
    g.addColorStop(0.42, color.fill)
    g.addColorStop(1, color.dark)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(0, 0, r, ry, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.beginPath()
    ctx.ellipse(-r * 0.4, -ry * 0.42, r * 0.14, r * 0.28, -0.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.globalAlpha *= 0.95
    drawEmblem(color.emblem, 0, ry * 0.1, r * 0.4, color.mark)
    ctx.restore()
  }

  function drawCloud(cx, cy, s) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
    ctx.beginPath()
    ctx.arc(cx, cy, 26 * s, 0, Math.PI * 2)
    ctx.arc(cx + 30 * s, cy - 12 * s, 32 * s, 0, Math.PI * 2)
    ctx.arc(cx + 64 * s, cy, 24 * s, 0, Math.PI * 2)
    ctx.arc(cx + 32 * s, cy + 8 * s, 26 * s, 0, Math.PI * 2)
    ctx.fill()
  }

  function drawBackground() {
    var sky = ctx.createLinearGradient(0, 0, 0, H)
    sky.addColorStop(0, '#BDE7FF')
    sky.addColorStop(1, '#EEF9FF')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, H)
    var scale = clamp(Math.min(W, H) / 500, 0.55, 1.6)
    clouds.forEach(function (c) {
      drawCloud(c.x * W, topBar + c.y * (H - topBar) * 0.8, c.s * scale)
    })
    ctx.fillStyle = '#A7E3A0'
    ctx.beginPath()
    ctx.ellipse(W * 0.2, H + H * 0.02, W * 0.45, H * 0.1, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#8CD98A'
    ctx.beginPath()
    ctx.ellipse(W * 0.8, H + H * 0.03, W * 0.5, H * 0.11, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  function drawRainbow(cx, cy, outer, thickness, filled, alpha) {
    ctx.save()
    ctx.lineCap = 'round'
    for (var i = 0; i < COLORS.length; i++) {
      var r = outer - i * thickness
      if (r <= thickness) break
      ctx.globalAlpha = (filled[i] ? 1 : 0.22) * (alpha == null ? 1 : alpha)
      ctx.strokeStyle = filled[i] ? COLORS[i].fill : '#94A3B8'
      ctx.lineWidth = thickness * 0.86
      ctx.beginPath()
      ctx.arc(cx, cy, r - thickness / 2, Math.PI, 0)
      ctx.stroke()
    }
    ctx.restore()
  }

  function drawBalloons() {
    balloons.forEach(function (b) {
      if (b.state === 'popped' || b.state === 'gone') return
      var x = laneX(b)
      var rotation = 0
      if (b.state === 'wiggle') rotation = Math.sin(b.wiggle * 28) * 0.18 * (b.wiggle / 0.6) * (reduceMotion ? 0.4 : 1)
      else if (!reduceMotion) rotation = Math.sin(clock * 0.8 + b.phase) * 0.05
      drawBalloon(x, b.y, radius, b.color, rotation, 1)
    })

    // Gentle hint ring around a matching balloon (slow, never flashing).
    if (state === 'playing' && (sinceProgress > HINT_AFTER_SECONDS || wrongTaps >= 2)) {
      var candidates = poppable().filter(function (b) {
        return b.color === target() && b.y < H - radius && b.y > topBar
      })
      if (candidates.length) {
        var hint = candidates[0]
        var pulse = reduceMotion ? 0.7 : 0.55 + 0.3 * Math.sin(clock * Math.PI)
        ctx.save()
        ctx.globalAlpha = pulse
        ctx.strokeStyle = '#FFFFFF'
        ctx.lineWidth = Math.max(4, radius * 0.12)
        ctx.setLineDash([radius * 0.25, radius * 0.18])
        ctx.beginPath()
        ctx.ellipse(laneX(hint), hint.y, radius * 1.3, radius * 1.5, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }
    }

    if (usingKeyboard && focused && (focused.state === 'float' || focused.state === 'wiggle')) {
      ctx.save()
      ctx.strokeStyle = '#0F172A'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.ellipse(laneX(focused), focused.y, radius * 1.3, radius * 1.5, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()
    }
  }

  function drawParticles() {
    particles.forEach(function (p) {
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max)
      if (p.shape === 'star') drawEmblem('star', p.x, p.y, p.size * 1.4, p.color)
      else {
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    })
  }

  function drawPrompt() {
    var t = target()
    var pad = 10
    var rightReserve = (embedded ? 0 : 146) + topBar * 1.5
    var h = topBar - pad * 2
    var w = clamp(W - pad * 2 - rightReserve, 150, 560)
    var x = pad
    var y = pad
    promptRect = { x: x, y: y, w: w, h: h }

    ctx.save()
    ctx.shadowColor = 'rgba(15, 23, 42, 0.12)'
    ctx.shadowBlur = 12
    ctx.shadowOffsetY = 3
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
    roundRectPath(x, y, w, h, Math.min(24, h / 2))
    ctx.fill()
    ctx.restore()

    var iconR = h * 0.3
    drawBalloon(x + h * 0.5, y + h * 0.42, iconR, t, 0, 1)

    var textX = x + h + 4
    var textW = w - h - 16
    var dotsH = h * 0.2
    var size = fitFont('Pop the ' + t.name + ' balloons!', textW, h * 0.36)
    var baseline = y + h * 0.5
    ctx.textBaseline = 'middle'
    ctx.font = font(size)
    var parts = [
      ['Pop the ', '#1E293B'],
      [t.name, t.text],
      [' balloons!', '#1E293B'],
    ]
    var cx = textX
    parts.forEach(function (part) {
      ctx.fillStyle = part[1]
      ctx.fillText(part[0], cx, baseline - dotsH * 0.55)
      cx += ctx.measureText(part[0]).width
    })

    for (var i = 0; i < POPS_PER_ROUND; i++) {
      var dx = textX + dotsH * 0.6 + i * dotsH * 1.6
      var dy = baseline + size * 0.55
      ctx.beginPath()
      ctx.arc(dx, dy, dotsH * 0.55, 0, Math.PI * 2)
      if (i < pops) {
        ctx.fillStyle = t.fill
        ctx.fill()
      } else {
        ctx.strokeStyle = '#CBD5E1'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }
  }

  function drawProgressRainbow() {
    var size = topBar * 0.62
    var right = W - 12 - (embedded ? 0 : 142)
    var cx = right - size
    var cy = topBar * 0.72
    ctx.save()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)'
    roundRectPath(cx - size - 8, 8, size * 2 + 16, topBar - 16, 18)
    ctx.fill()
    ctx.restore()
    drawRainbow(cx, cy, size, size / 7.5, completed)
  }

  function drawCenteredText(text, y, size, color, weight) {
    size = fitFont(text, W * 0.86, size, weight)
    ctx.font = font(size, weight)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(4, size * 0.16)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)'
    ctx.strokeText(text, W / 2, y)
    ctx.fillStyle = color
    ctx.fillText(text, W / 2, y)
    ctx.textAlign = 'left'
    return size
  }

  function drawTitle() {
    var m = Math.min(W, H)
    var titleY = H * 0.16
    var titleSize = fitFont('Rainbow Balloon Pop', W * 0.86, clamp(m * 0.11, 24, 72))
    var outer = clamp(Math.min(m * 0.42, H * 0.62 - titleY - titleSize * 0.8), 40, 400)
    drawRainbow(W / 2, H * 0.62, outer, outer / 8, [true, true, true, true, true, true], 0.9)
    drawCenteredText('Rainbow Balloon Pop', titleY, titleSize, '#1E293B')
    var r = clamp(m * 0.12, 34, 70)
    var cy = H * 0.55
    ctx.save()
    ctx.shadowColor = 'rgba(15, 23, 42, 0.2)'
    ctx.shadowBlur = 16
    ctx.fillStyle = '#E11D48'
    ctx.beginPath()
    ctx.arc(W / 2, cy, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    ctx.lineWidth = Math.max(4, r * 0.12)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.stroke()
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.moveTo(W / 2 - r * 0.28, cy - r * 0.42)
    ctx.lineTo(W / 2 + r * 0.46, cy)
    ctx.lineTo(W / 2 - r * 0.28, cy + r * 0.42)
    ctx.closePath()
    ctx.fill()
    drawCenteredText('Tap to play', cy + r + clamp(m * 0.08, 20, 44), clamp(m * 0.06, 18, 36), '#1E293B')
  }

  function drawRoundEnd() {
    var m = Math.min(W, H)
    var appear = reduceMotion ? 1 : clamp(stateTime / 0.4, 0, 1)
    ctx.save()
    ctx.globalAlpha = appear
    var r = clamp(m * 0.16, 36, 90)
    drawBalloon(W / 2, H * 0.52, r, target(), 0, 1)
    drawCenteredText('Great job!', H * 0.52 - r * 1.8, clamp(m * 0.1, 26, 64), target().text)
    ctx.restore()
  }

  function drawFinale() {
    var m = Math.min(W, H)
    var titleY = H * 0.14
    var titleSize = clamp(m * 0.11, 26, 72)
    var outer = clamp(Math.min(m * 0.38, H * 0.56 - titleY - titleSize * 0.8), 40, 360)
    drawRainbow(W / 2, H * 0.56, outer, outer / 8, completed)
    drawCenteredText('You did it!', titleY, titleSize, '#1E293B')
    var bw = clamp(W * 0.5, 200, 300)
    var bh = clamp(m * 0.13, 56, 76)
    var bx = W / 2 - bw / 2
    var by = H * 0.6
    playAgainRect = { x: bx, y: by, w: bw, h: bh }
    ctx.save()
    ctx.shadowColor = 'rgba(15, 23, 42, 0.2)'
    ctx.shadowBlur = 14
    ctx.fillStyle = '#E11D48'
    roundRectPath(bx, by, bw, bh, bh / 2)
    ctx.fill()
    ctx.restore()
    if (usingKeyboard && !focused) {
      ctx.strokeStyle = '#0F172A'
      ctx.lineWidth = 4
      roundRectPath(bx - 5, by - 5, bw + 10, bh + 10, bh / 2 + 5)
      ctx.stroke()
    }
    var size = fitFont('Play again', bw * 0.8, bh * 0.42)
    ctx.font = font(size)
    ctx.fillStyle = '#FFFFFF'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Play again', W / 2, by + bh / 2 + 1)
    ctx.textAlign = 'left'
  }

  function draw() {
    ctx.clearRect(0, 0, W, H)
    drawBackground()
    if (state === 'finale') drawFinale()
    if (state === 'title') {
      ctx.save()
      ctx.globalAlpha = 0.55
      drawBalloons()
      ctx.restore()
      drawTitle()
    } else {
      drawBalloons()
    }
    drawParticles()
    if (state === 'playing' || state === 'roundEnd') {
      drawPrompt()
      drawProgressRainbow()
    } else {
      promptRect = null
    }
    if (state !== 'finale') playAgainRect = null
    if (state === 'roundEnd') drawRoundEnd()
  }

  // ---- loop ------------------------------------------------------------------
  function loop(now) {
    if (!running) return
    var dt = Math.min(0.05, (now - lastFrame) / 1000 || 0)
    lastFrame = now
    update(dt)
    draw()
    requestAnimationFrame(loop)
  }

  // ---- thumbnail (used only by tools/make-thumbnail) ---------------------------
  function drawThumbnail() {
    layout(1200, 750)
    clouds = [
      { x: 0.06, y: 0.1, s: 1.3 },
      { x: 0.78, y: 0.05, s: 1.1 },
      { x: 0.62, y: 0.62, s: 0.9 },
    ]
    topBar = 0
    drawBackground()
    drawRainbow(600, 520, 420, 52, [true, true, true, true, true, true])
    var spots = [
      [215, 430, 92, 0, -0.1],
      [405, 345, 100, 1, 0.05],
      [600, 300, 108, 2, 0],
      [795, 345, 100, 3, -0.05],
      [985, 430, 92, 4, 0.1],
      [1110, 225, 70, 5, 0.12],
    ]
    spots.forEach(function (s) {
      drawBalloon(s[0], s[1], s[2], COLORS[s[3]], s[4], 1)
    })
    drawBalloon(105, 230, 66, COLORS[5], -0.12, 1)
    W = 1200
    H = 750
    ctx.save()
    ctx.font = font(84)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 18
    ctx.strokeStyle = '#FFFFFF'
    ctx.strokeText('Rainbow Balloon Pop', 600, 650)
    ctx.fillStyle = '#1E293B'
    ctx.fillText('Rainbow Balloon Pop', 600, 650)
    ctx.restore()
    window.RBP_THUMBNAIL_READY = true
  }

  // ---- start -----------------------------------------------------------------
  if (THUMBNAIL_MODE) {
    drawThumbnail()
    return
  }
  // Read-only test hook, only when the page is opened with ?debug (never by the player).
  if (/[?&]debug(&|$)/.test(window.location.search)) {
    window.RBP_DEBUG = function () {
      return {
        state: state,
        round: round,
        pops: pops,
        target: state === 'playing' ? target().name : null,
        soundOn: Sound.isEnabled(),
        embedded: embedded,
        balloons: poppable().map(function (b) {
          return { color: b.color.name, x: laneX(b), y: b.y }
        }),
        playAgain: playAgainRect,
      }
    }
  }

  layout()
  fillBalloons(true)
  announce('Rainbow Balloon Pop. Tap or press Enter to play.')
  lastFrame = performance.now()
  requestAnimationFrame(loop)
})()
