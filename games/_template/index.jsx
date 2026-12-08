'use client'

/**
 * GAME TEMPLATE: copy this folder to games/<your-slug>/ to start a new game.
 * ---------------------------------------------------------------------------
 * This is a starting skeleton, not a game. Folders whose names start with an
 * underscore are ignored, so it never appears on the website. Your copy is
 * picked up automatically once it has an entry in lib/games.js.
 *
 * The player (components/games/GamePlayer.jsx) renders your default export
 * inside a sized, positioned game area and passes these props:
 *
 *   soundOn       boolean: play sounds only when true; react when it changes.
 *   isFullscreen  boolean: the game area just got bigger or smaller.
 *
 * Contract every game must follow:
 *   1. Fill the parent: use absolute inset-0 (or 100% width/height) and redraw
 *      on resize (ResizeObserver). The area changes on rotation and fullscreen.
 *   2. Support the inputs listed in the game's `controls` in lib/games.js.
 *      Pointer events cover touch and mouse. Keyboard events arrive on the
 *      player's game area ([data-game-stage]), which gets focus automatically.
 *   3. Clean up everything in the effect cleanup: animation frames, timers,
 *      listeners, AudioContext, WebGL renderers. Restart works by unmounting
 *      and mounting again.
 *   4. Keep assets in this folder (e.g. assets/pop.mp3, textures/wood.png,
 *      models/bear.glb) and import them:  import popUrl from './assets/pop.mp3'
 *      They are bundled with this game only and download when it is played.
 *      Never load anything from other websites.
 *   5. Child safety: no network requests to other services, no cookies or
 *      localStorage, no links out of the game, no ads, no purchases, no text
 *      input, no personal information.
 *   6. Pause when the tab is hidden, and respect prefers-reduced-motion.
 *
 * Plain JS / Canvas / WebGL / Three.js engine instead of React? Name the entry
 * file index.js and export a mount() function instead of a component; see
 * components/games/VanillaGame.jsx.
 */
import { useEffect, useRef } from 'react'

export default function TemplateGame({ soundOn }) {
  const canvasRef = useRef(null)
  const soundRef = useRef(soundOn)
  soundRef.current = soundOn

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let running = !document.hidden
    let audio = null

    // 1. Keep the canvas sharp at any size and pixel density.
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    // Sounds: create the AudioContext lazily, after the child's first interaction.
    const beep = () => {
      if (!soundRef.current) return
      audio = audio || new AudioContext()
      const osc = audio.createOscillator()
      const gain = audio.createGain()
      gain.gain.value = 0.08
      osc.connect(gain).connect(audio.destination)
      osc.start()
      osc.stop(audio.currentTime + 0.12)
    }

    // 2. Input: pointer events cover touch and mouse.
    const onPointerDown = () => beep()
    const onKeyDown = (event) => {
      if (event.key === ' ' || event.key === 'Enter') beep()
    }
    // Keyboard events arrive on the focused game area (the player's stage element).
    const stage = canvas.closest('[data-game-stage]') || window
    canvas.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('keydown', onKeyDown)

    // 6. Pause when hidden.
    const onVisibility = () => {
      running = !document.hidden
      if (running) loop()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const loop = () => {
      if (!running) return
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      // …draw your game here (use calmer, slower animation when reduceMotion is true)…
      frame = requestAnimationFrame(loop)
    }
    loop()

    // 3. Clean up everything.
    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('visibilitychange', onVisibility)
      audio?.close()
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
}
