import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Rivet — Matthew Smith',
}

const platforms = ['Instagram', 'YouTube', 'TikTok']

const stats = [
  { number: '160', label: 'Instagram Posts' },
  { number: '1,225', label: 'Instagram Followers' },
  { number: '12', label: 'YouTube Videos Produced' },
]

export default function Rivet() {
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
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">Rivet</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((p) => (
          <span key={p} className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]">
            {p}
          </span>
        ))}
      </div>

      {/* Overview */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-16">
        Rivet is a fan marketing platform for musicians. I produced social media content across Instagram and YouTube. My role was content strategy, video production, and community building for a music tech startup.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#181818] border border-[#2a2a2a] rounded-2xl p-6 text-center">
            <p className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">{stat.number}</p>
            <p className="text-xs uppercase tracking-widest text-[#d1d5db] font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-20">
        I created content that educated and engaged an audience of independent musicians. This included tutorial content with the founding team, community spotlights, and high-profile artist interviews for the Fanarchy podcast series on YouTube.
      </p>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 1 — Instagram */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Instagram Content</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] mb-8">
          <Image
            src="/rivet-instagram-feed.png"
            alt="Rivet Instagram feed"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { src: '/rivet-explainer.png', title: 'Product Explainer', description: 'Worked directly with the head of product to create tutorial content for musicians.', href: 'https://www.instagram.com/userivetapp/reel/CwQK69cOMNR/' },
            { src: '/rivet-artisthours.png', title: 'Artist Office Hours', description: 'Invited musicians to the office to create authentic behind-the-scenes content.', href: 'https://www.instagram.com/userivetapp/reel/CwV5SXLJ1YD/', objectPosition: 'top' },
            { src: '/rivet-spotlight.png', title: 'Community Spotlight', description: 'Featured active users to showcase how they use Rivet and make them feel appreciated.', href: 'https://www.instagram.com/userivetapp/reel/CwV_klqsvAi/' },
            { src: '/rivet-google.png', title: 'Google For Startups', description: 'Created content around awards and milestone achievements to build brand credibility.', href: 'https://www.instagram.com/p/CxVedz6rPrn/' },
          ].map((card) => (
            <a key={card.title} href={card.href} target="_blank" rel="noopener noreferrer" className="group bg-[#181818] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#3b82f6]/50 hover:brightness-110 transition-all duration-200">
              <div className="relative w-full h-48">
                <Image src={card.src} alt={card.title} fill className="object-cover" style={{ objectPosition: card.objectPosition || 'center' }} />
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

      {/* Section 2 — YouTube */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Fanarchy Podcast on YouTube</h2>
        <div className="flex flex-col items-center mb-10">
          <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] w-full max-w-lg">
            <Image
              src="/rivet-dojacatmanager.png"
              alt="Interview with Doja Cat's Manager Josh Kaplan"
              width={800}
              height={600}
              className="w-full h-auto"
            />
          </div>
          <p className="text-[#d1d5db] text-sm mt-4 mb-6 text-center">Interview: Doja Cat's Manager Josh Kaplan</p>
          <OutlineButton href="https://youtu.be/EGeB3PRwUa4">
            Watch: Doja Cat Manager Interview
          </OutlineButton>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
          <Image
            src="/rivet-youtube-grid.png"
            alt="Rivet YouTube channel grid"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </section>
    </main>
  )
}

function OutlineButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#3b82f6] text-[#3b82f6] text-sm font-medium hover:bg-[#3b82f6] hover:text-white transition-all duration-200"
    >
      {children} <span className="text-xs opacity-60">↗</span>
    </a>
  )
}
