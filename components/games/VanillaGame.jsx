'use client'

import { useEffect, useRef } from 'react'

/**
 * Adapter for games written in plain JavaScript, Canvas, WebGL or Three.js
 * rather than React.
 *
 * Your engine exports a `mount(container, options)` function that draws into
 * `container` and returns a controller:
 *
 *   export function mount(container, { soundOn }) {
 *     // create a <canvas> / renderer inside container, start the loop…
 *     return {
 *       setSoundOn(on) {},   // optional: called when the sound button is toggled
 *       destroy() {},        // required: stop loops, remove listeners, free GPU memory
 *     }
 *   }
 *
 * The game's index.js can simply export it; the player detects mount() and uses
 * this adapter automatically:
 *
 *   export { mount } from './engine'
 *
 * Restart is handled by the player: it unmounts (calling destroy) and mounts again.
 */
export default function VanillaGame({ mount, soundOn }) {
  const containerRef = useRef(null)
  const controllerRef = useRef(null)
  const soundRef = useRef(soundOn)
  soundRef.current = soundOn

  useEffect(() => {
    const controller = mount(containerRef.current, { soundOn: soundRef.current }) || {}
    controllerRef.current = controller
    return () => {
      controllerRef.current = null
      controller.destroy?.()
    }
  }, [mount])

  useEffect(() => {
    controllerRef.current?.setSoundOn?.(soundOn)
  }, [soundOn])

  return <div ref={containerRef} className="absolute inset-0" />
}
