import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Sublet Inn — Matthew Smith',
}

const platforms = ['Instagram', 'Website']

const stats = [
  { number: '60→100%', label: 'Tenant Occupancy' },
  { number: '312', label: 'Instagram Posts' },
  { number: 'Multi-platform', label: 'FB Marketplace, Craigslist, Coliving.com' },
]

const featuredCards = [
  {
    src: '/subletinn-housing.png',
    title: 'Housing Showcase',
    description: 'Shot content to promote the accommodation and amenities of our living spaces.',
    href: 'https://www.instagram.com/p/C4G3kVHPyNn/',
  },
  {
    src: '/subletinn-community.png',
    title: 'Community Content',
    description: 'Shot content to showcase the fun and community feeling of living with your housemates.',
    href: 'https://www.instagram.com/p/C7zKim_RKBI/',
  },
]

export default function SubletInn() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20 md:py-28">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[#d1d5db] hover:text-white text-sm mb-14 transition-colors"
      >
        <span>←</span> Back
      </Link>

      {/* Header */}
      <p className="text-xs tracking-[0.2em] uppercase text-[#d1d5db] mb-4 font-medium">Case Study</p>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">Sublet Inn</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((p) => (
          <span key={p} className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]">
            {p}
          </span>
        ))}
      </div>

      {/* Overview */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-16">
        Sublet Inn is a Chicago coliving company. I managed social media content on Instagram and content across housing listings (FB Marketplace, Craigslist, Coliving.com etc), producing posts that showcased properties and built a sense of community among residents.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#181818] border border-[#2a2a2a] rounded-2xl p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">{stat.number}</p>
            <p className="text-xs uppercase tracking-widest text-[#d1d5db] font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-20">
        I created two main content pillars for Sublet Inn's Instagram: property showcases that promoted the spaces and amenities, and community content that captured the social experience of living with your housemates. The goal was to make prospective tenants feel the lifestyle before they moved in. This content strategy contributed to taking tenant occupancy from around 60% to full capacity.
      </p>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 1 — Instagram Feed */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Instagram Content</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
          <Image
            src="/subletinn-feed.png"
            alt="Sublet Inn Instagram feed"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </section>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 2 — Featured Posts */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Featured Posts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {featuredCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#181818] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#3b82f6]/50 hover:brightness-110 transition-all duration-200"
            >
              <div className="relative w-full h-48">
                <Image src={card.src} alt={card.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-white font-semibold mb-1 group-hover:text-[#3b82f6] transition-colors duration-200">{card.title}</p>
                <p className="text-[#d1d5db] text-sm leading-relaxed">{card.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
