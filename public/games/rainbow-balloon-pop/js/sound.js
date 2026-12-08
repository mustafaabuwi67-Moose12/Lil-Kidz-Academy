/*
 * Rainbow Balloon Pop: sound
 * ---------------------------------------------------------------------------
 * All sounds are synthesized in the browser with the Web Audio API, so there are
 * no audio files to download. Spoken words use the device's built-in, on-device
 * voices only (voices with localService = true); voices that would send text to
 * an online service are never used. If no on-device English voice exists, the
 * game simply shows the words on screen without speaking them.
 *
 * Volumes are deliberately gentle and pass through a compressor to avoid sudden
 * loud peaks. Nothing here stores or sends any data.
 */
;(function () {
  'use strict'

  var AudioCtx = window.AudioContext || window.webkitAudioContext
  var MASTER_VOLUME = 0.5
  var ctx = null
  var master = null
  var enabled = true

  function audio() {
    if (!AudioCtx) return null
    if (!ctx) {
      try {
        ctx = new AudioCtx()
      } catch (e) {
        AudioCtx = null
        return null
      }
      var compressor = ctx.createDynamicsCompressor()
      compressor.threshold.value = -20
      compressor.ratio.value = 8
      master = ctx.createGain()
      master.gain.value = enabled ? MASTER_VOLUME : 0
      master.connect(compressor)
      compressor.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume().catch(function () {})
    return ctx
  }

  function tone(freq, delay, duration, type, volume, slideTo) {
    var ac = audio()
    if (!ac || !enabled) return
    var t = ac.currentTime + (delay || 0)
    var osc = ac.createOscillator()
    var gain = ac.createGain()
    osc.type = type || 'sine'
    osc.frequency.setValueAtTime(freq, t)
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(volume || 0.2, t + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    osc.connect(gain)
    gain.connect(master)
    osc.start(t)
    osc.stop(t + duration + 0.05)
  }

  function puff(volume) {
    var ac = audio()
    if (!ac || !enabled) return
    var length = Math.floor(ac.sampleRate * 0.12)
    var buffer = ac.createBuffer(1, length, ac.sampleRate)
    var data = buffer.getChannelData(0)
    for (var i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3)
    var src = ac.createBufferSource()
    var filter = ac.createBiquadFilter()
    var gain = ac.createGain()
    src.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.value = 1400
    filter.Q.value = 0.8
    gain.gain.value = volume
    src.connect(filter)
    filter.connect(gain)
    gain.connect(master)
    src.start()
  }

  // ---- speech (on-device voices only) --------------------------------------
  var synth = window.speechSynthesis || null
  var voice = null
  var PREFERRED = ['Samantha', 'Karen', 'Moira', 'Tessa', 'Ava', 'Allison', 'Susan', 'Zira', 'Aria', 'Jenny', 'Serena']

  function pickVoice() {
    if (!synth) return
    var local = synth.getVoices().filter(function (v) {
      return v.localService && /^en([-_]|$)/i.test(v.lang)
    })
    voice =
      local.find(function (v) {
        return PREFERRED.some(function (name) {
          return v.name.indexOf(name) !== -1
        })
      }) ||
      local.find(function (v) {
        return /en[-_]US/i.test(v.lang)
      }) ||
      local[0] ||
      null
  }

  if (synth) {
    pickVoice()
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice)
    else synth.onvoiceschanged = pickVoice
  }

  function say(text) {
    if (!enabled || !synth || !voice) return
    try {
      synth.cancel()
      var utterance = new SpeechSynthesisUtterance(text)
      utterance.voice = voice
      utterance.lang = voice.lang
      utterance.rate = 0.9
      utterance.pitch = 1.15
      utterance.volume = 0.9
      synth.speak(utterance)
    } catch (e) {
      /* speech is optional */
    }
  }

  // ---- public API ------------------------------------------------------------
  var PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66]

  window.RBPSound = {
    /** Call from a tap or key press: browsers only allow audio after a user action. */
    unlock: function () {
      audio()
      if (!voice) pickVoice()
    },
    isEnabled: function () {
      return enabled
    },
    setEnabled: function (on) {
      enabled = !!on
      if (master && ctx) master.gain.setTargetAtTime(enabled ? MASTER_VOLUME : 0, ctx.currentTime, 0.03)
      if (!enabled && synth) synth.cancel()
    },
    suspend: function () {
      if (synth) synth.cancel()
      if (ctx && ctx.state === 'running') ctx.suspend().catch(function () {})
    },
    resume: function () {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(function () {})
    },
    say: say,
    pop: function (note) {
      puff(0.22)
      tone(note || 660, 0, 0.16, 'sine', 0.16, (note || 660) * 0.55)
    },
    correct: function (step) {
      var base = PENTATONIC[Math.min(step, PENTATONIC.length - 1)]
      tone(base, 0.05, 0.28, 'triangle', 0.14)
      tone(base * 1.5, 0.13, 0.32, 'sine', 0.09)
    },
    gentleNo: function () {
      tone(392, 0, 0.18, 'triangle', 0.1)
      tone(330, 0.16, 0.26, 'triangle', 0.09)
    },
    celebrate: function () {
      ;[523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone(f, i * 0.12, 0.4, 'triangle', 0.12)
      })
    },
    finale: function () {
      ;[523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach(function (f, i) {
        tone(f, i * 0.14, 0.5, 'triangle', 0.11)
        tone(f * 2, i * 0.14 + 0.04, 0.35, 'sine', 0.04)
      })
    },
  }
})()
