import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Intraplex — Matthew Smith',
}

const platforms = ['LinkedIn']

const stats = [
  { number: 'LinkedIn', label: 'Thought Leadership' },
  { number: 'Instagram', label: 'Visual Content' },
  { number: 'B2B', label: 'Enterprise Audience' },
]

const linkedInCards = [
  {
    src: '/intraplex-linkedin-intro.png',
    title: 'The Problems Intraplex Solves',
    description: 'Wrote posts positioning Intraplex as the secure AI solution for regulated businesses.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7394144621595070464',
  },
  {
    src: '/intraplex-linkedin-costs.png',
    title: 'Hidden Costs of AI',
    description: 'Created content highlighting the risks executives face when scaling cloud AI.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7394163738871984128',
  },
]

export default function Intraplex() {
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
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">Intraplex</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((p) => (
          <span key={p} className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]">
            {p}
          </span>
        ))}
      </div>

      {/* Overview */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-16">
        Intraplex is an enterprise AI startup that provides on-premise document search for regulated industries. I created written content for LinkedIn and visual content for Instagram to position the company as a thought leader in AI data privacy.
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
        I wrote and designed content that explained complex AI topics for executive audiences in regulated industries like healthcare and finance. The LinkedIn strategy focused on educating decision-makers about the risks of cloud AI and the benefits of on-premise solutions. The Instagram content used illustrated graphics to make dense technical concepts accessible and shareable.
      </p>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 1 — LinkedIn */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">LinkedIn Content</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {linkedInCards.map((card) => (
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

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 2 — Instagram */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Instagram Content</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
          <Image
            src="/intraplex-instagram-2.png"
            alt="Intraplex Instagram content"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </section>
    </main>
  )
}
