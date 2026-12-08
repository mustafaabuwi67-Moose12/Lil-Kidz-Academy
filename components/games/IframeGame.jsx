'use client'

import { useCallback, useEffect, useRef } from 'react'

/**
 * Runs a finished, standalone HTML5 game (runtime: 'iframe' in lib/games.js)
 * from public/games/<slug>/ inside a locked-down sandbox.
 *
 * sandbox="allow-scripts" only, so the game:
 *   - runs in its own isolated origin, separate from the website;
 *   - cannot use cookies, localStorage, sessionStorage or IndexedDB;
 *   - cannot open pop-ups or new tabs, navigate the page, or submit forms;
 *   - cannot read or change anything on the surrounding page.
 * The server also sends a Content-Security-Policy for these files (next.config.js)
 * that blocks requests to any other website.
 *
 * The player tells the game about the sound button with a message:
 *   { source: 'lka-player', type: 'sound', soundOn: true | false }
 * sent when the game loads and whenever the button is pressed. The page never
 * listens for messages from the game.
 */
export default function IframeGame({ src, title, soundOn }) {
  const frameRef = useRef(null)

  const sendSound = useCallback(() => {
    frameRef.current?.contentWindow?.postMessage({ source: 'lka-player', type: 'sound', soundOn }, '*')
  }, [soundOn])

  useEffect(() => {
    sendSound()
  }, [sendSound])

  return (
    <iframe
      ref={frameRef}
      src={src}
      title={`${title} game`}
      sandbox="allow-scripts"
      allow="autoplay"
      referrerPolicy="no-referrer"
      onLoad={() => {
        sendSound()
        frameRef.current?.focus()
      }}
      className="absolute inset-0 h-full w-full border-0 bg-white"
    />
  )
}
