import Image from 'next/image'
import Link from 'next/link'

const brands = [
  {
    name: 'Light Pong',
    slug: 'light-pong',
    platforms: ['TikTok', 'Instagram', 'YouTube', 'Facebook', 'Discord', 'X/Twitter'],
    metric: '74K TikTok followers, 50M views in 3 months',
  },
  {
    name: 'Rivet',
    slug: 'rivet',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    metric: 'Fan marketing content for music tech startup',
  },
  {
    name: 'Sublet Inn',
    slug: 'sublet-inn',
    platforms: ['Instagram', 'Website'],
    metric: 'Chicago coliving community content',
  },
  {
    name: 'The Matt Show',
    slug: 'the-matt-show',
    platforms: ['YouTube', 'Instagram'],
    metric: '217 videos produced, 67K views',
  },
  {
    name: 'Intraplex',
    slug: 'intraplex',
    platforms: ['LinkedIn'],
    metric: 'B2B thought leadership content',
  },
]

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      {/* Hero */}
      <section className="mb-20 md:mb-28">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-12">
          {/* Left: text */}
          <div className="flex-1 max-w-lg">
            <p className="text-xs tracking-[0.2em] uppercase text-[#d1d5db] mb-6 font-medium">
              Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">
              Matthew Smith
            </h1>
            <p className="text-lg md:text-xl text-[#e5e7eb] font-normal mb-5">
              Social Media Strategist &amp; Content Producer
            </p>
            <p className="text-[#d1d5db] text-sm md:text-base max-w-md leading-relaxed">
              I build social presences that grow audiences, drive engagement, and make brands worth following.
            </p>
          </div>

          {/* Right: portrait */}
          <div className="flex-shrink-0 flex justify-center md:justify-end">
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40 scale-90"
                style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
              />
              {/* Image */}
              <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-[#2a2a2a]">
                <Image
                  src="/headshot.png"
                  alt="Matthew Smith"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[#2a2a2a] mb-14" />

      {/* Brand grid */}
      <section>
        <p className="text-xs tracking-[0.2em] uppercase text-[#d1d5db] mb-8 font-medium">
          Selected Work
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </section>
    </main>
  )
}

function BrandCard({ brand }) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group block bg-[#181818] border border-[#2a2a2a] rounded-2xl p-7 hover:border-[#3b82f6]/40 hover:bg-[#1c1c1c] transition-all duration-200"
    >
      <div className="flex flex-col h-full min-h-[160px] justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white mb-3 group-hover:text-[#3b82f6] transition-colors duration-200">
            {brand.name}
          </h2>
          <div className="flex flex-wrap gap-1.5 mb-6">
            {brand.platforms.map((p) => (
              <span
                key={p}
                className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
        <p className="text-[#3b82f6] text-sm font-semibold leading-tight">
          {brand.metric}
        </p>
      </div>
    </Link>
  )
}
