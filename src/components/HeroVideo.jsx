// Poster + autoplay muted loop video, served from public/video/.
const HERO_VIDEO_SRC = '/video/hero-mobile.mp4'

export default function HeroVideo() {
  return (
    <section id="top" className="relative h-screen min-h-[720px] overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover zoom"
        poster="/images/lobby.webp"
        src={HERO_VIDEO_SRC || undefined}
        autoPlay muted loop playsInline
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(14,12,10,.65) 0%,rgba(14,12,10,.25) 40%,rgba(14,12,10,.92) 100%)' }} />
      <div className="relative z-10 h-full max-w-page mx-auto px-6 lg:px-10 flex flex-col justify-end pb-28">
        <p className="eyebrow rise" style={{ animationDelay: '.2s' }}>Waterfront Resort · Marina · Beach</p>
        <h1 className="rise mt-6 leading-[.95]" style={{ fontSize: 'clamp(52px,9vw,124px)', animationDelay: '.4s' }}>
          Where the harbour<br /><em className="font-light text-gold-hover">meets the evening.</em>
        </h1>
        <p className="rise mt-8 max-w-xl text-[17px] leading-[1.7] text-muted" style={{ animationDelay: '.7s' }}>
          A quiet landmark of stone, timber and light, set between the marina and the sea.
        </p>
        <div className="rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: '.9s' }}>
          <a href="#reserve" className="btn-solid">Reserve your stay</a>
          <a href="#arrival" className="btn-ghost">Discover</a>
        </div>
      </div>
      <div className="absolute bottom-8 right-10 z-10 hidden lg:flex items-center gap-3 eyebrow !text-muted">
        Scroll
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
      </div>
    </section>
  )
}
