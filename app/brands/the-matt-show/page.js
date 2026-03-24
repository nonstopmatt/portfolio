import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'The Matt Show — Matthew Smith',
}

const platforms = ['YouTube', 'Instagram']

const stats = [
  { number: '217', label: 'Videos Produced' },
  { number: '414', label: 'YouTube Subscribers' },
  { number: '67K+', label: 'Total Views' },
]

export default function TheMattShow() {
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
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">The Matt Show</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((p) => (
          <span key={p} className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]">
            {p}
          </span>
        ))}
      </div>

      {/* Overview */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-16">
        The Matt Show is my personal podcast and video series exploring culture, creativity, and the people behind them. I handle all production: booking guests, filming, editing, thumbnail design, and distribution across YouTube, Instagram, and Spotify.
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
        I built The Matt Show from scratch as a long-form interview series featuring artists, managers, entrepreneurs, and creatives. Every episode is fully self-produced. The show covers topics from artist management to building fanbases to the future of the creator economy. I also repurpose long-form interviews into short-form Instagram clips to extend reach.
      </p>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 1 — YouTube */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">YouTube Interviews</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] mb-8">
          <Image
            src="/mattshow-youtube.png"
            alt="The Matt Show YouTube channel"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <OutlineButton href="https://youtu.be/hwBCO-QTOKI?si=UcGlozRJdR99xYN3">
            Watch: Sydny August Interview
          </OutlineButton>
          <OutlineButton href="https://youtu.be/azRtEnCukoc?si=C3Wkacquhb1zMMD6">
            Watch: Juliana Miller on A&R
          </OutlineButton>
          <OutlineButton href="https://youtu.be/HS8bDJbAzXQ?si=FxVAXGleFJjM5ugk">
            Watch: Claude Cimeus on AI Events
          </OutlineButton>
        </div>
      </section>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 2 — Instagram */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Instagram Clips</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] mb-8">
          <Image
            src="/mattshow-instagram.png"
            alt="The Matt Show Instagram clips"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <OutlineButton href="https://www.instagram.com/p/Cy_hiwbuUtT/">
            Watch: Clip 1
          </OutlineButton>
          <OutlineButton href="https://www.instagram.com/p/CyochWSOSXM/">
            Watch: Clip 2
          </OutlineButton>
          <OutlineButton href="https://www.instagram.com/p/CufEWTrg3IV/">
            Watch: Clip 3
          </OutlineButton>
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
