import { useCallback } from 'react'
import useMediaQuery from '../hooks/useMediaQuery.js'

// Media lives in public/video and public/images (see .superdesign/design-system.md → Media).
const VIDEO_MOBILE = '/video/hero-mobile.mp4' // 720×1280 portrait
const VIDEO_DESKTOP = '/video/hero.mp4' // 1920×1080 landscape
const POSTER = '/images/pool-day.webp'

export default function HeroVideo() {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const src = isDesktop ? VIDEO_DESKTOP : VIDEO_MOBILE

  // React does not reliably write the `muted` attribute, and iOS will only autoplay muted video.
  const startMuted = useCallback((el) => {
    if (!el) return
    el.muted = true
    el.play?.().catch(() => {}) // autoplay refused (e.g. Low Power Mode): the poster stays visible
  }, [])

  return (
    <section id="top" className="relative h-[100svh] overflow-hidden bg-navy text-alabaster">
      {reduceMotion ? (
        <img src={POSTER} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <video
          key={src} // switching breakpoint swaps the file cleanly
          ref={startMuted}
          className="absolute inset-0 w-full h-full object-cover zoom"
          src={src}
          poster={POSTER}
          autoPlay muted loop playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}

      {/* Navy wash: light at the top for the nav, deep at the bottom behind the headline */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg,rgba(13,27,42,.55) 0%,rgba(13,27,42,.08) 28%,rgba(13,27,42,.45) 50%,rgba(13,27,42,.8) 70%,rgba(13,27,42,.92) 100%)' }}
      />

      <div className="relative z-10 h-full max-w-page mx-auto px-5 sm:px-6 lg:px-10 flex flex-col justify-end pb-[calc(40px+env(safe-area-inset-bottom))] lg:pb-28">
        <p className="eyebrow !text-brass rise" style={{ animationDelay: '.2s' }}>Private Residences · Ionian Coast</p>
        <h1 className="rise mt-5 leading-[.98] text-balance" style={{ fontSize: 'clamp(44px,9vw,112px)', animationDelay: '.4s' }}>
          Where the Ionian Meets <em className="font-light text-brass">Architectural Grace</em>
        </h1>
        <p className="rise mt-5 lg:mt-8 max-w-xl text-[16px] lg:text-[17px] leading-[1.7] text-alabaster/80" style={{ animationDelay: '.7s' }}>
          Sea-facing residences shaped by light, stone and proportion.
        </p>
        <div className="rise mt-8 lg:mt-10" style={{ animationDelay: '.9s' }}>
          <a href="#residences" className="btn-solid w-full sm:w-auto hover:!bg-alabaster hover:!text-walnut active:!bg-alabaster active:!text-walnut">Explore Residences</a>
        </div>
      </div>

      <div className="absolute bottom-8 right-10 z-10 hidden lg:flex items-center gap-3 eyebrow !text-alabaster/70">
        Scroll
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B8975A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
      </div>
    </section>
  )
}
