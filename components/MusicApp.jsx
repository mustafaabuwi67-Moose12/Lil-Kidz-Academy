'use client'

import { useState, useRef, useEffect } from 'react'

// ── Song catalogue ────────────────────────────────────────────────────────────
const SONGS = [
  {
    id: 0,
    title: 'I Love Cookies',
    src: '/songs/i-love-cookies.wav',
    emoji: '🍪',
    hex: '#D32F2F',      // Material Red 700
    hexDark: '#B71C1C',  // Material Red 900
    light: '#FFCDD2',    // Red 100
    lightText: '#B71C1C',
    featured: true,
  },
  {
    id: 1,
    title: 'Humpty Dumpty Big Balloon Ride',
    src: '/songs/humpty-dumpty-big-balloon-ride.wav',
    emoji: '🎈',
    hex: '#1565C0',      // Material Blue 800
    hexDark: '#0D47A1',  // Material Blue 900
    light: '#BBDEFB',    // Blue 100
    lightText: '#1565C0',
  },
  {
    id: 2,
    title: 'Wheels on the Space Bus',
    src: '/songs/wheels-on-the-space-bus.wav',
    emoji: '🚀',
    hex: '#6A1B9A',      // Material Purple 800
    hexDark: '#4A148C',  // Material Purple 900
    light: '#E1BEE7',    // Purple 100
    lightText: '#6A1B9A',
  },
  {
    id: 3,
    title: 'Education Is The Way',
    src: '/songs/education-is-the-way.wav',
    emoji: '📚',
    hex: '#2E7D32',      // Material Green 800
    hexDark: '#1B5E20',  // Material Green 900
    light: '#C8E6C9',    // Green 100
    lightText: '#2E7D32',
  },
  {
    id: 4,
    title: 'Frogs Jumping',
    src: '/songs/frogs-jumping.wav',
    emoji: '🐸',
    hex: '#00695C',      // Material Teal 700
    hexDark: '#004D40',  // Material Teal 900
    light: '#B2DFDB',    // Teal 100
    lightText: '#00695C',
  },
  {
    id: 5,
    title: 'The Hungry Itsy Bitsy Spider',
    src: '/songs/the-hungry-itsy-bitsy-spider.mp3',
    emoji: '🕷️',
    hex: '#E65100',      // Material Deep Orange 900
    hexDark: '#BF360C',
    light: '#FFE0B2',    // Orange 100
    lightText: '#E65100',
  },
  {
    id: 6,
    title: 'Hola Means Hello',
    src: '/songs/hola-means-hello.mp3',
    emoji: '🌎',
    hex: '#C2185B',      // Material Pink 800
    hexDark: '#880E4F',  // Material Pink 900
    light: '#FCE4EC',    // Pink 50
    lightText: '#C2185B',
  },
  {
    id: 7,
    title: 'Three Clean Mice',
    src: '/songs/three-clean-mice.mp3',
    emoji: '🐭',
    hex: '#F57F17',      // Material Amber 900
    hexDark: '#E65100',
    light: '#FFF9C4',    // Yellow 100
    lightText: '#E65100',
  },
]

// Fixed waveform heights (deterministic — no hydration issues)
const WAVEFORM = [
  38,62,50,78,42,88,58,72,45,92,34,76,64,44,90,52,68,84,40,58,
  74,48,88,34,62,80,44,70,54,94,38,82,58,73,48,88,35,64,79,52,
]

function fmt(secs) {
  if (!secs || !isFinite(secs)) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function PlayIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
function PauseIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  )
}
function SkipPrevIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6V6zm3.5 6L18 18V6L9.5 12z" />
    </svg>
  )
}
function SkipNextIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 18l8.5-6L6 6v12zm2.5-6 5.5 4V8l-5.5 4zm7-6v12h2V6h-2z" />
    </svg>
  )
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function MusicApp() {
  const [activeIdx, setActiveIdx]   = useState(0)
  const [isPlaying, setIsPlaying]   = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration]     = useState(0)

  const audioRef    = useRef(null)
  const autoPlayRef = useRef(false)

  const song     = SONGS[activeIdx]
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  // Load (and conditionally auto-play) when activeIdx changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    setCurrentTime(0)
    setDuration(0)
    audio.load()
    if (autoPlayRef.current) {
      autoPlayRef.current = false
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [activeIdx])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }

  const selectSong = (idx) => {
    if (idx === activeIdx) {
      togglePlay()
      return
    }
    autoPlayRef.current = true
    setIsPlaying(false)
    setActiveIdx(idx)
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audio.currentTime = pct * duration
    setCurrentTime(pct * duration)
  }

  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
        onEnded={() => { setIsPlaying(false); setCurrentTime(0) }}
      >
        <source src={song.src} />
      </audio>

      {/* ── HERO / FEATURED PLAYER ──────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-20 md:py-28 lg:py-36"
        style={{ background: 'linear-gradient(135deg, #1565C0 0%, #1976D2 45%, #D32F2F 100%)' }}
      >

        {/* Ambient blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-yellow-400/25 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-red-400/20 blur-3xl" />
          <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-yellow-300/15 blur-3xl" />
        </div>

        {/* Floating decorations */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden>
          <span className="absolute top-8  left-8   text-5xl opacity-20 animate-float">🎵</span>
          <span className="absolute top-14 right-14 text-4xl opacity-20 animate-float-delayed">⭐</span>
          <span className="absolute top-28 left-1/4  text-3xl opacity-15 animate-float-slow">🎶</span>
          <span className="absolute bottom-14 left-14  text-4xl opacity-20 animate-float-delayed">🎸</span>
          <span className="absolute bottom-20 right-1/3 text-5xl opacity-15 animate-float">✨</span>
          <span className="absolute bottom-8  right-8  text-4xl opacity-20 animate-float-slow">🎤</span>
          <span className="absolute top-1/2 left-5 -translate-y-1/2 text-3xl opacity-15 animate-float-slow2">🎹</span>
          <span className="absolute top-36  right-5 text-3xl opacity-15 animate-float-delayed">🌟</span>
          <span className="absolute top-1/3 left-1/2 text-2xl opacity-10 animate-float">🎼</span>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

          {/* Eyebrow + headline */}
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-[0.15em] text-blue-900">
              🎤 Original Kids Music · Licensed Worldwide
            </span>
            <h1 className="font-fredoka mt-5 text-4xl leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
              Songs Kids <span className="text-yellow-300">Love</span>,<br />
              Brands <span className="text-red-300">Trust</span>
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base font-semibold text-white/70 md:text-lg">
              High-energy, original tracks built for little ears — perfect for retail,
              restaurants &amp; family venues.
            </p>
          </div>

          {/* ── FEATURED PLAYER CARD ─────────────────────────────────────────── */}
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">

            {/* Dynamic color header */}
            <div
              className="px-6 py-5"
              style={{ background: `linear-gradient(135deg, ${song.hex}cc 0%, ${song.hexDark} 100%)` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 text-5xl drop-shadow">{song.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-red-600 ring-2 ring-white/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                      ▶ Now Playing
                    </span>
                    {song.featured && (
                      <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-gray-900">
                        ⭐ Featured
                      </span>
                    )}
                  </div>
                  <h2 className="font-fredoka truncate text-xl text-white md:text-2xl">
                    {song.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Player body */}
            <div className="px-6 pb-8 pt-5">

              {/* Featured subtitle (only for I Love Cookies) */}
              {song.featured && (
                <p
                  className="mb-4 rounded-r-xl border-l-4 py-2 pl-3 pr-2 text-sm italic"
                  style={{
                    borderColor: song.hex,
                    backgroundColor: song.light,
                    color: song.lightText,
                  }}
                >
                  A universal kids anthem available for worldwide retail, restaurant and kids
                  venue licensing
                </p>
              )}

              {/* Waveform visualiser */}
              <div className="mb-4 flex h-12 items-end gap-[2.5px] px-1">
                {WAVEFORM.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 origin-bottom rounded-full transition-colors duration-500 ${
                      isPlaying ? 'animate-wave-bar' : ''
                    }`}
                    style={{
                      height: `${h}%`,
                      backgroundColor: song.hex,
                      opacity: isPlaying ? 0.75 : 0.25,
                      animationDelay: `${(i % 10) * 0.09}s`,
                    }}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div
                className="group relative mb-1 h-3 cursor-pointer overflow-hidden rounded-full bg-gray-200"
                onClick={handleSeek}
                role="slider"
                aria-valuemin={0}
                aria-valuemax={duration || 100}
                aria-valuenow={currentTime}
                aria-label="Song progress"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-100"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(to right, ${song.hex}cc, ${song.hex})`,
                  }}
                />
                {/* Thumb */}
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 bg-white shadow-md opacity-0 transition-opacity group-hover:opacity-100"
                  style={{
                    left: `calc(${progress}% - 8px)`,
                    borderColor: song.hex,
                  }}
                />
              </div>

              {/* Time display */}
              <div className="mb-6 flex justify-between text-xs font-bold text-gray-400">
                <span>{fmt(currentTime)}</span>
                <span>{fmt(duration)}</span>
              </div>

              {/* Transport controls */}
              <div className="flex items-center justify-center gap-5">
                {/* Prev */}
                <button
                  onClick={() => selectSong((activeIdx - 1 + SONGS.length) % SONGS.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all hover:scale-110 hover:bg-gray-200 active:scale-95"
                  aria-label="Previous song"
                >
                  <SkipPrevIcon className="h-5 w-5" />
                </button>

                {/* Play / Pause — big */}
                <button
                  onClick={togglePlay}
                  className="flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl active:scale-95"
                  style={{ background: `linear-gradient(135deg, ${song.hex}, ${song.hexDark})` }}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <PauseIcon className="h-7 w-7 text-white" />
                  ) : (
                    <PlayIcon className="ml-1 h-7 w-7 text-white" />
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={() => selectSong((activeIdx + 1) % SONGS.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all hover:scale-110 hover:bg-gray-200 active:scale-95"
                  aria-label="Next song"
                >
                  <SkipNextIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SONG CATALOG ────────────────────────────────────────────────────── */}
      <section id="songs" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Section heading */}
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-blue-700 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              🎵 Full Catalog
            </span>
            <h2 className="font-fredoka mt-4 text-3xl text-gray-800 md:text-5xl">
              8 Original Songs for Kids
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500 md:text-base">
              Click any song to load it in the player above. Every track is an original,
              licensing-ready production.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {SONGS.map((s, idx) => {
              const isActive      = idx === activeIdx
              const isThisPlaying = isActive && isPlaying

              return (
                <button
                  key={s.id}
                  onClick={() => selectSong(idx)}
                  className="group relative overflow-hidden rounded-2xl bg-white text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none"
                  style={
                    isActive
                      ? { outline: `3px solid ${s.hex}`, outlineOffset: '2px' }
                      : {}
                  }
                  aria-label={`Play ${s.title}`}
                  aria-pressed={isActive}
                >
                  {/* Color top bar */}
                  <div
                    className="h-2"
                    style={{
                      background: `linear-gradient(to right, ${s.hex}99, ${s.hex})`,
                    }}
                  />

                  <div className="p-4">
                    {/* Emoji */}
                    <div className="mb-2 text-4xl leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110">
                      {s.emoji}
                    </div>

                    {/* Now-playing indicator */}
                    {isThisPlaying && (
                      <div className="mb-1.5 flex items-center gap-1">
                        {[0, 1, 2].map((j) => (
                          <div
                            key={j}
                            className="w-0.5 h-3 origin-bottom rounded-full animate-wave-bar"
                            style={{ backgroundColor: s.hex, animationDelay: `${j * 0.2}s` }}
                          />
                        ))}
                        <span
                          className="ml-1 text-[10px] font-bold uppercase tracking-wider"
                          style={{ color: s.hex }}
                        >
                          Playing
                        </span>
                      </div>
                    )}

                    {/* Title */}
                    <p className="mb-3 text-sm font-bold leading-snug text-gray-800 line-clamp-2">
                      {s.title}
                    </p>

                    {/* Play button pill */}
                    <div
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold transition-opacity"
                      style={
                        isThisPlaying
                          ? { backgroundColor: s.hex, color: '#fff' }
                          : { backgroundColor: s.light, color: s.lightText }
                      }
                    >
                      {isThisPlaying ? (
                        <><PauseIcon className="h-3 w-3" /> Pause</>
                      ) : isActive ? (
                        <><PlayIcon className="h-3 w-3" /> Resume</>
                      ) : (
                        <><PlayIcon className="h-3 w-3" /> Play</>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
