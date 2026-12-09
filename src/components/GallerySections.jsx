function Figure({ src, alt, caption, className = '' }) {
  return (
    <figure className={`img-hover ${className}`}>
      <div className="overflow-hidden aspect-[3/4]">
        <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <figcaption className="mt-5 flex items-center justify-between border-t hair pt-4">
        <span className="font-serif text-2xl">{caption}</span>
      </figcaption>
    </figure>
  )
}

function Arrival() {
  return (
    <section id="arrival" className="pb-[72px] lg:pb-[140px] px-6 lg:px-10">
      <div className="max-w-page mx-auto grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
        <div className="lg:col-span-5 img-hover">
          <div className="frame overflow-hidden aspect-[3/4]">
            <img src="/images/entrance.webp" alt="The Ionis Grand entrance with brass plaque and curved stone bench" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="lg:col-span-2 hidden lg:block" />
        <div className="lg:col-span-5 flex flex-col gap-10">
          <div>
            <p className="eyebrow">01 — Arrival</p>
            <h2 className="mt-5 leading-[1.05]" style={{ fontSize: 'clamp(34px,5vw,64px)' }}>Stone, timber,<br />and a warm welcome.</h2>
            <p className="mt-6 max-w-md text-[16.5px] leading-[1.8] text-muted">
              Arrive along a curved promenade of inlaid stone, beneath a canopy of dark steel and walnut. Inside, a double-height lobby of veined marble and fluted wood waits in soft light.
            </p>
          </div>
          <div className="img-hover self-end w-4/5">
            <div className="overflow-hidden aspect-[3/4]">
              <img src="/images/lobby.webp" alt="Double-height lobby with marble columns and walnut reception" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pool() {
  return (
    <section id="pool" className="py-[72px] lg:py-[140px] px-6 lg:px-10 bg-surface">
      <div className="max-w-page mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">02 — Pool &amp; Cabanas</p>
            <h2 className="mt-5 leading-[1.05]" style={{ fontSize: 'clamp(34px,5vw,64px)' }}>From the first swim<br />to the last toast.</h2>
          </div>
          <p className="lg:col-span-5 text-[16.5px] leading-[1.8] text-muted">
            A rooftop pool above the marina, with draped cabanas, a candlelit bar and long views across the yachts. By day, quiet and bright. By night, glowing turquoise.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-10">
          <Figure src="/images/pool-day.webp" alt="Rooftop pool by day" caption="Daylight" />
          <Figure src="/images/pool-night.webp" alt="Rooftop pool and cabanas at night above the marina" caption="After dark" className="sm:mt-24" />
        </div>
      </div>
    </section>
  )
}

function Promenade() {
  return (
    <section id="promenade" className="py-[72px] lg:py-[140px] px-6 lg:px-10">
      <div className="max-w-page mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <p className="lg:col-span-5 lg:order-1 order-2 text-[16.5px] leading-[1.8] text-muted">
            Step out onto a private promenade that runs the length of the bay: a running track, courts, shaded gardens and a pale crescent of beach, always a few steps from your door.
          </p>
          <div className="lg:col-span-7 lg:order-2 order-1 lg:text-right">
            <p className="eyebrow">03 — Promenade &amp; Beach</p>
            <h2 className="mt-5 leading-[1.05]" style={{ fontSize: 'clamp(34px,5vw,64px)' }}>The bay, at your pace.</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-10">
          <Figure src="/images/promenade-night.webp" alt="Waterfront promenade at night" caption="Evening walk" className="sm:mt-24 order-2 sm:order-1" />
          <Figure src="/images/promenade-day.webp" alt="Waterfront promenade, running track and beach by day" caption="Morning light" className="order-1 sm:order-2" />
        </div>
      </div>
    </section>
  )
}

export default function GallerySections() {
  return (<><Arrival /><Pool /><Promenade /></>)
}
