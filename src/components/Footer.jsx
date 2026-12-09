import Monogram from './Monogram.jsx'

const EXPLORE = [
  ['Arrival', '#arrival'],
  ['Pool & Cabanas', '#pool'],
  ['Promenade & Beach', '#promenade'],
  ['Suites & Rooms', '#suites'],
  ['Reservations', '#reserve'],
]
const link = 'inline-flex items-center min-h-[44px] hover:text-alabaster transition-colors'

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-alabaster px-5 sm:px-6 lg:px-10 pt-20 pb-[calc(88px+env(safe-area-inset-bottom))] md:pb-10">
      <div className="max-w-page mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <Monogram />
            <span className="font-serif text-[19px] tracking-[.32em] uppercase">The Ionis Grand</span>
          </div>
          <p className="mt-6 max-w-sm text-[15px] leading-[1.8] text-alabaster/70">Receive news of openings and private previews.</p>
          <form className="mt-6 flex border-b border-alabaster/20 max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email address" aria-label="Email address" className="flex-1 min-w-0 py-3 outline-none text-[15px] !text-alabaster placeholder:!text-alabaster/50" />
            <button type="submit" className="eyebrow !text-brass px-2 min-h-[44px]">Subscribe</button>
          </form>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow !text-brass">Explore</p>
          <ul className="mt-4 text-[15px] text-alabaster/70">
            {EXPLORE.map(([l, h]) => <li key={h}><a href={h} className={link}>{l}</a></li>)}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow !text-brass">Contact</p>
          <ul className="mt-4 text-[15px] text-alabaster/70">
            <li><a href="mailto:reservations@ionisgrand.com" className={link}>reservations@ionisgrand.com</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-page mx-auto mt-16 pt-6 border-t border-alabaster/15 flex flex-wrap justify-between gap-4 text-[12px] text-alabaster/60">
        <span>© The Ionis Grand. All rights reserved.</span>
        <span className="tracking-[.2em] uppercase">Draft concept</span>
      </div>
    </footer>
  )
}
