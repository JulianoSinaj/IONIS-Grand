import { ROOMS } from '../data/rooms.js'

export default function SuitesSection({ selectedRoom, onSelect }) {
  return (
    <section id="suites" className="py-[72px] lg:py-[120px] px-6 lg:px-10 bg-alabaster">
      <div className="max-w-page mx-auto">
        <div className="max-w-2xl">
          <p className="eyebrow">Suites &amp; Rooms</p>
          <h2 className="mt-5 leading-[1.1]" style={{ fontSize: 'clamp(34px,5vw,60px)' }}>Three ways to stay.</h2>
          <p className="mt-6 text-[16px] leading-[1.8] text-stone">
            Each tier is composed around light, proportion and the water. Rates shown are indicative and subject to season.
          </p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((r) => (
            <article key={r.id} className={`suite flex flex-col border hair bg-ivory ${selectedRoom === r.id ? 'picked' : ''}`}>
              <div className="overflow-hidden aspect-[4/3] img-hover">
                <img src={r.image} alt={r.alt} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="flex flex-col flex-1 p-7 lg:p-8">
                <p className="eyebrow">{r.tier}</p>
                <h3 className="mt-3 text-[30px] leading-tight">{r.name}</h3>
                <p className="mt-2 text-[13px] tracking-[.12em] uppercase text-stone">{r.size}</p>
                <ul className="mt-6 space-y-3 text-[15px] leading-[1.6] text-stone">
                  {r.amenities.map((a) => (
                    <li key={a} className="flex gap-3">
                      <span className="mt-[9px] w-1.5 h-px shrink-0 bg-brass" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <div className="flex items-baseline justify-between border-t hair pt-5">
                    <span className="text-[12px] tracking-[.2em] uppercase text-stone">From</span>
                    <span>
                      <span className="font-serif text-[34px] text-brass-deep">${r.rate}</span>
                      <span className="text-[13px] text-stone"> / night</span>
                    </span>
                  </div>
                  <p className="mt-1 text-right text-[11px] tracking-[.14em] uppercase text-stone">Indicative rate</p>
                  <button type="button" onClick={() => onSelect(r.id)} className="btn-ghost w-full mt-6">Select Suite</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
