import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Light Pong — Matthew Smith',
}

const platforms = ['TikTok', 'Instagram', 'YouTube', 'Facebook', 'Discord', 'X/Twitter']

const stats = [
  { number: '74.1K', label: 'TikTok Followers' },
  { number: '1.8M', label: 'TikTok Likes' },
  { number: '4,813', label: 'Instagram Followers' },
  { number: '93', label: 'YouTube Videos' },
]

export default function LightPong() {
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
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-5">Light Pong</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((p) => (
          <span key={p} className="text-[10px] tracking-wide uppercase font-medium px-2.5 py-1 rounded-full bg-[#242424] text-[#d1d5db] border border-[#333]">
            {p}
          </span>
        ))}
      </div>

      {/* Overview */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-16">
        Light Pong is the world's first 1-dimensional game system. I managed social media across TikTok, Instagram, YouTube, Facebook, Discord, and X. My role was content strategy, video production, and community building.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#181818] border border-[#2a2a2a] rounded-2xl p-6 text-center">
            <p className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">{stat.number}</p>
            <p className="text-xs uppercase tracking-widest text-[#d1d5db] font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="text-[#d1d5db] text-base leading-relaxed max-w-2xl mb-20">
        I built Light Pong's TikTok presence from scratch, producing organic content that drove multiple viral videos. The strategy focused on showing real people's reactions to the product in social settings, which created authentic shareability. I also ran a YouTube documentary series called 'In The Office With Light Pong' covering the full product development journey.
      </p>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 1 — TikTok */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Viral TikTok Growth</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
            <Image
              src="/lightpong-tiktok-profile.png"
              alt="Light Pong TikTok profile"
              width={800}
              height={600}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
            <Image
              src="/lightpong-tiktok-grid.png"
              alt="Light Pong TikTok grid"
              width={800}
              height={600}
              className="w-full h-auto"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <OutlineButton href="https://www.tiktok.com/@playlightpong/video/7000743804974206214">
            Watch: 6.9M View Video
          </OutlineButton>
          <OutlineButton href="https://www.tiktok.com/@playlightpong/video/6987836719550926085">
            Watch: 4.9M View Video
          </OutlineButton>
          <OutlineButton href="https://www.tiktok.com/@playlightpong/video/6976661193276558597">
            Watch: 3.9M View Video
          </OutlineButton>
        </div>
      </section>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 2 — Instagram */}
      <section className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">Instagram Content</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a]">
          <Image
            src="/lightpong-instagram-feed.png"
            alt="Light Pong Instagram feed"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </section>

      <div className="border-t border-[#2a2a2a] mb-20" />

      {/* Section 3 — YouTube */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-[#3b82f6] mb-8">In The Office YouTube Series</h2>
        <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] mb-8">
          <Image
            src="/lightpong-youtube.png"
            alt="Light Pong YouTube series"
            width={1200}
            height={700}
            className="w-full h-auto"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <OutlineButton href="https://youtu.be/LGQTd2BY1AI?si=DwE2sGvWL1EpBC8D">
            Best of: Recap of 2022 Progress
          </OutlineButton>
          <OutlineButton href="https://youtu.be/yG75plKNBN0?si=RZXsq5UMBfV60PQt">
            Best of: Reviewing Our Knock-Off
          </OutlineButton>
          <OutlineButton href="https://youtu.be/gV0OOioj_aY?si=GVDlxlHpIlb7J6bi">
            Livestream: Kickstarter Launch Day
          </OutlineButton>
          <OutlineButton href="https://youtu.be/cpEtBydg_hE">
            Community Video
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
