import Monogram from './Monogram.jsx'

const LINKS = [
  ['Arrival', '#arrival'],
  ['Pool & Cabanas', '#pool'],
  ['Promenade', '#promenade'],
  ['Suites', '#suites'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  return (
    <header className="absolute top-0 inset-x-0 z-30">
      <div className="max-w-page mx-auto px-6 lg:px-10 h-24 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-4">
          <Monogram />
          <span className="font-serif text-[19px] tracking-[.32em] uppercase">The Ionis Grand</span>
        </a>
        <nav className="hidden lg:flex items-center gap-10">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="navlink">{label}</a>
          ))}
        </nav>
        <a href="#reserve" className="btn-ghost hidden sm:inline-block">Reserve</a>
      </div>
    </header>
  )
}
