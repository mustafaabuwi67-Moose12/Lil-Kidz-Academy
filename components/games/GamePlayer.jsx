'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'
import IframeGame from '@/components/games/IframeGame'
import VanillaGame from '@/components/games/VanillaGame'
import { loadGameModule } from '@/components/games/loadGameModule'

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null
}

function canFullscreen() {
  return Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled)
}

function ToolbarButton({ label, icon, onClick, pressed }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-3 text-sm font-extrabold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunshine sm:px-4"
    >
      <Icon name={icon} className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sr-only sm:hidden">{label}</span>
    </button>
  )
}

/** Turns a loaded game module into a component: a default-exported React component, or a mount() engine. */
function componentFrom(mod) {
  if (typeof mod.default === 'function') return mod.default
  if (typeof mod.mount === 'function') {
    const MountedGame = (props) => <VanillaGame mount={mod.mount} {...props} />
    return MountedGame
  }
  throw new Error('A game must export a default React component or a mount() function')
}

/**
 * Reusable frame for every game: start screen, lazy loading, sound toggle,
 * restart and fullscreen. `game` comes from toPlayerGame() in lib/gameCatalog.js.
 *
 * Module games: code downloads only after Play is pressed (loadGameModule).
 * Iframe games: the sandboxed frame is created only after Play is pressed.
 * Nothing here stores data or contacts any external service: the sound setting
 * lives in memory for this visit only.
 */
export default function GamePlayer({ game }) {
  const frameRef = useRef(null)
  const stageRef = useRef(null)
  const [phase, setPhase] = useState('idle') // idle | loading | ready | error
  const [GameComponent, setGameComponent] = useState(null)
  const [runId, setRunId] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenSupported, setFullscreenSupported] = useState(false)
  const hasSound = game.hasSound

  useEffect(() => {
    setFullscreenSupported(canFullscreen())
    const onChange = () => setIsFullscreen(fullscreenElement() === frameRef.current)
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('webkitfullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('webkitfullscreenchange', onChange)
    }
  }, [])

  // Keyboard input goes to the game: the stage itself, or the iframe inside it.
  const focusStage = () =>
    requestAnimationFrame(() => {
      const target = stageRef.current?.querySelector('iframe') || stageRef.current
      target?.focus({ preventScroll: true })
    })

  const start = useCallback(async () => {
    if (game.runtime === 'iframe') {
      setPhase('ready')
      focusStage()
      return
    }
    setPhase('loading')
    try {
      const mod = await loadGameModule(game.slug)
      const Component = componentFrom(mod)
      setGameComponent(() => Component)
      setPhase('ready')
      focusStage()
    } catch {
      setPhase('error')
    }
  }, [game.runtime, game.slug])

  const restart = () => {
    setRunId((id) => id + 1)
    focusStage()
  }

  const toggleFullscreen = async () => {
    const frame = frameRef.current
    try {
      if (fullscreenElement()) {
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document)
      } else {
        await (frame.requestFullscreen || frame.webkitRequestFullscreen).call(frame)
      }
    } catch {
      // Fullscreen can be refused by the browser; the game keeps working inline.
    }
    focusStage()
  }

  const ratio = game.aspectRatio

  return (
    <div
      ref={frameRef}
      className={`flex flex-col overflow-hidden bg-ink ${isFullscreen ? 'h-full w-full' : 'rounded-3xl p-2 shadow-lift sm:p-3'}`}
    >
      <div
        className={`relative ${isFullscreen ? 'min-h-0 flex-1' : 'w-full overflow-hidden rounded-2xl'} bg-slate-900`}
        style={isFullscreen ? undefined : { aspectRatio: ratio }}
      >
        <div
          ref={stageRef}
          data-game-stage=""
          tabIndex={phase === 'ready' ? 0 : -1}
          role="application"
          aria-label={`${game.title} game area`}
          className="absolute inset-0 touch-none select-none overscroll-contain outline-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
        >
          {phase === 'ready' && game.runtime === 'iframe' && (
            <IframeGame key={runId} src={game.src} title={game.title} soundOn={hasSound && soundOn} />
          )}
          {phase === 'ready' && game.runtime !== 'iframe' && GameComponent && (
            <GameComponent key={runId} soundOn={hasSound && soundOn} isFullscreen={isFullscreen} />
          )}
        </div>

        {phase !== 'ready' && (
          <div className="absolute inset-0">
            <Image src={game.thumbnail} alt="" fill sizes="(min-width: 1200px) 1100px, 100vw" className="object-cover" priority />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/45 p-4 text-center">
              {phase === 'error' ? (
                <>
                  <p className="rounded-2xl bg-white px-5 py-3 font-bold text-ink">
                    Sorry, this game couldn&rsquo;t load. Please try again.
                  </p>
                  <button type="button" onClick={start} className="btn-light">
                    <Icon name="restart" className="h-5 w-5" />
                    Try again
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={start}
                  disabled={phase === 'loading'}
                  className="group flex flex-col items-center gap-2 rounded-3xl p-2 sm:gap-3 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sunshine"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-600 text-white shadow-lift ring-4 ring-white/40 transition-transform group-hover:scale-105 sm:h-24 sm:w-24 sm:ring-8">
                    {phase === 'loading' ? (
                      <span className="h-6 w-6 animate-spin sm:h-8 sm:w-8 rounded-full border-4 border-white/40 border-t-white" aria-hidden="true" />
                    ) : (
                      <Icon name="play" className="ml-1 h-7 w-7 fill-current sm:h-10 sm:w-10" />
                    )}
                  </span>
                  <span className="rounded-full bg-white px-4 py-1 font-fredoka text-base font-semibold text-ink shadow-soft sm:px-5 sm:py-2 sm:text-xl">
                    {phase === 'loading' ? 'Loading…' : 'Play'}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className={`flex flex-wrap items-center justify-between gap-2 ${isFullscreen ? 'p-3' : 'pt-2 sm:pt-3'}`}>
        <p className="truncate px-2 font-fredoka text-lg font-semibold text-white">{game.title}</p>
        <div className="flex items-center gap-2">
          {hasSound && (
            <ToolbarButton
              label={soundOn ? 'Sound on' : 'Sound off'}
              icon={soundOn ? 'volume' : 'volumeOff'}
              pressed={soundOn}
              onClick={() => setSoundOn((on) => !on)}
            />
          )}
          {phase === 'ready' && <ToolbarButton label="Restart" icon="restart" onClick={restart} />}
          {fullscreenSupported && (
            <ToolbarButton
              label={isFullscreen ? 'Exit full screen' : 'Full screen'}
              icon={isFullscreen ? 'shrink' : 'expand'}
              onClick={toggleFullscreen}
            />
          )}
        </div>
      </div>
    </div>
  )
}
