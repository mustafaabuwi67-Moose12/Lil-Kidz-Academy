export default function Footer() {
  return (
    <footer className="bg-gray-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 text-xl shadow-md">
              🎵
            </div>
            <div>
              <p className="font-fredoka text-xl text-white">Little Kidz Academy</p>
              <p className="text-xs text-gray-500">Where Learning Meets Music</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex gap-6 text-sm font-semibold text-gray-500">
            <a href="#songs"     className="transition-colors hover:text-white">Songs</a>
            <a href="#licensing" className="transition-colors hover:text-white">Licensing</a>
            <a href="mailto:licensing@littlekidzacademy.com" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>

          {/* Email */}
          <a
            href="mailto:licensing@littlekidzacademy.com"
            className="text-sm font-semibold text-violet-400 transition-colors hover:text-violet-300"
          >
            licensing@littlekidzacademy.com
          </a>

        </div>

        <div className="mt-8 border-t border-gray-800 pt-8 text-center text-xs text-gray-600">
          © 2025 Little Kidz Academy. All rights reserved. All songs are original productions.
        </div>

      </div>
    </footer>
  )
}
