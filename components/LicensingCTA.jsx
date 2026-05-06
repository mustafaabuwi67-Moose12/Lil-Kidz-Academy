const USE_CASES = [
  {
    emoji: '🏪',
    title: 'Retail',
    desc: 'Grocery stores, toy shops, kids boutiques — create a fun, engaging atmosphere that keeps families shopping longer.',
  },
  {
    emoji: '🍽️',
    title: 'Restaurants',
    desc: 'Family dining, fast-food chains, pizza parlours — keep kids happy and parents coming back.',
  },
  {
    emoji: '🎡',
    title: 'Kids Venues',
    desc: "Theme parks, play centers, children's museums — professional audio that kids genuinely love.",
  },
]

export default function LicensingCTA() {
  return (
    <section
      id="licensing"
      className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-24 md:py-32"
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-yellow-400/20 blur-3xl" />
        <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-red-500/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-yellow-400 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-900">
            🌟 Licensing Opportunity
          </span>
          <h2 className="font-fredoka mt-5 text-4xl text-white md:text-6xl">
            Ready to License?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            <strong className="text-yellow-300">I Love Cookies</strong> is our flagship song —
            a universal kids anthem ready for worldwide retail, restaurant, and family venue
            placement. Contact us to discuss licensing.
          </p>
        </div>

        {/* Use-case cards */}
        <div className="mb-14 grid gap-5 md:grid-cols-3">
          {USE_CASES.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mb-3 text-4xl">{card.emoji}</div>
              <h3 className="font-fredoka mb-2 text-xl text-white">{card.title}</h3>
              <p className="text-sm leading-relaxed text-white/70">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA card */}
        <div className="rounded-3xl bg-white p-8 text-center shadow-2xl md:p-12">
          <div className="mb-4 text-5xl">📧</div>
          <h3 className="font-fredoka mb-3 text-2xl text-gray-800 md:text-3xl">
            Get in Touch
          </h3>
          <p className="mx-auto mb-7 max-w-md text-sm text-gray-500 md:text-base">
            Our team is ready to discuss licensing terms, custom packages, and volume
            pricing for your brand or venue.
          </p>
          <a
            href="mailto:licensing@littlekidzacademy.com"
            id="contact"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-8 py-4 text-base font-black text-blue-900 shadow-lg transition-all duration-200 hover:bg-yellow-300 hover:scale-105 hover:shadow-xl md:text-lg"
          >
            📩 licensing@littlekidzacademy.com
          </a>
          <p className="mt-4 text-xs text-gray-400">
            Worldwide licensing available · Sync, background music &amp; more
          </p>
        </div>

      </div>
    </section>
  )
}
