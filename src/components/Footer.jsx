import Monogram from './Monogram.jsx'

const EXPLORE = [
  ['Arrival', '#arrival'],
  ['Pool & Cabanas', '#pool'],
  ['Promenade & Beach', '#promenade'],
  ['Suites & Rooms', '#suites'],
  ['Reservations', '#reserve'],
]
const link = 'hover:text-gold-hover transition-colors'

export default function Footer() {
  return (
    <footer id="contact" className="px-6 lg:px-10 pt-20 pb-10 border-t hair">
      <div className="max-w-page mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <Monogram />
            <span className="font-serif text-[19px] tracking-[.32em] uppercase">The Ionis Grand</span>
          </div>
          <p className="mt-6 max-w-sm text-[15px] leading-[1.8] text-muted">Receive news of openings and private previews.</p>
          <form className="mt-6 flex border-b hair max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email address" aria-label="Email address" className="flex-1 py-3 outline-none text-[15px]" />
            <button type="submit" className="eyebrow px-2">Subscribe</button>
          </form>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">Explore</p>
          <ul className="mt-6 space-y-3 text-[15px] text-muted">
            {EXPLORE.map(([l, h]) => <li key={h}><a href={h} className={link}>{l}</a></li>)}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow">Contact</p>
          <ul className="mt-6 space-y-3 text-[15px] text-muted">
            <li><a href="mailto:reservations@ionisgrand.com" className={link}>reservations@ionisgrand.com</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-page mx-auto mt-16 pt-6 border-t hair flex flex-wrap justify-between gap-4 text-[12px] text-muted">
        <span>© The Ionis Grand. All rights reserved.</span>
        <span className="tracking-[.2em] uppercase">Draft concept</span>
      </div>
    </footer>
  )
}
