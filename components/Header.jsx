export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-red-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-yellow-400 flex items-center justify-center text-xl md:text-2xl shadow-md flex-shrink-0">
              🎵
            </div>
            <div>
              <p className="font-fredoka text-lg md:text-2xl text-white leading-tight">
                Little Kidz Academy
              </p>
              <p className="text-[10px] md:text-xs text-red-200 font-bold tracking-widest uppercase hidden sm:block">
                Where Learning Meets Music
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-white">
            <a href="#songs"     className="hover:text-yellow-300 transition-colors">Songs</a>
            <a href="#licensing" className="hover:text-yellow-300 transition-colors">Licensing</a>
            <a href="#contact"   className="hover:text-yellow-300 transition-colors">Contact</a>
          </nav>

          {/* CTA — bold yellow with dark text */}
          <a
            href="#licensing"
            className="bg-yellow-400 text-gray-900 text-xs md:text-sm font-black px-4 py-2 md:px-6 md:py-3 rounded-full shadow-md hover:bg-yellow-300 hover:shadow-lg hover:scale-105 transition-all duration-200 whitespace-nowrap"
          >
            🎤 License Our Music
          </a>

        </div>
      </div>
    </header>
  )
}
