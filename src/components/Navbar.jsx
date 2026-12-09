import { useCallback, useEffect, useRef, useState } from 'react'
import Monogram from './Monogram.jsx'
import useScrolledPast from '../hooks/useScrolledPast.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { NAV_LINKS, whatsappHref } from '../config/site.js'

const Icon = ({ d, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const MENU = 'M4 7h16M4 12h16M10 17h10'
const CLOSE = 'M6 6l12 12M18 6L6 18'

/** Visual placeholder only: real EN/AL switching (i18n) arrives in Step 2. */
function LangToggle({ lang, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Language: ${lang === 'en' ? 'English' : 'Albanian'}. Switch language`}
      className={`inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-1.5 text-[12px] font-semibold tracking-[.14em] ${className}`}
    >
      <span className={lang === 'en' ? '' : 'opacity-45'}>EN</span>
      <span className="opacity-35" aria-hidden="true">|</span>
      <span className={lang === 'al' ? '' : 'opacity-45'}>AL</span>
    </button>
  )
}

function Brand({ compact }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 sm:gap-4 min-h-[44px] min-w-0" aria-label="The Ionis Grand, back to top">
      <Monogram size={compact ? 28 : 34} className="shrink-0 max-[359px]:hidden" />
      <span className="font-serif uppercase whitespace-nowrap text-[14px] tracking-[.2em] sm:text-[18px] sm:tracking-[.3em]">
        The Ionis Grand
      </span>
    </a>
  )
}

function MobileMenu({ open, onClose, lang, onToggleLang }) {
  const panel = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const f = panel.current.querySelectorAll('a[href], button')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  // Close first (restores page scrolling), then glide to the section.
  const go = (e, href) => {
    e.preventDefault()
    onClose()
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView()
      history.replaceState(null, '', href)
    })
  }

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden overflow-hidden transition-[visibility] duration-500 motion-reduce:duration-0 ${open ? 'visible' : 'invisible'}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/40 transition-opacity duration-500 motion-reduce:transition-none ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        ref={panel}
        role="dialog" aria-modal="true" aria-label="Menu"
        className={`absolute inset-y-0 right-0 w-[min(86vw,380px)] flex flex-col bg-alabaster text-walnut
          pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]
          transition-transform duration-500 ease-luxe motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-sand">
          <span className="eyebrow">Menu</span>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close menu" className="w-11 h-11 -mr-2.5 flex items-center justify-center">
            <Icon d={CLOSE} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 pt-4">
          <ul>
            {NAV_LINKS.map(([label, href], i) => (
              <li key={href} className="border-b border-sand">
                <a href={href} onClick={(e) => go(e, href)} className="flex items-baseline gap-4 min-h-[64px] py-4 active:text-brass-deep">
                  <span className="text-[11px] font-semibold tracking-[.2em] text-brass-deep tabular-nums">0{i + 1}</span>
                  <span className="font-serif text-[34px] leading-none">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-5 pt-6 flex items-center justify-between gap-4">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn-solid flex-1 !px-4">WhatsApp</a>
          <LangToggle lang={lang} onToggle={onToggleLang} className="border border-sand" />
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const scrolled = useScrolledPast(24)
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState('en')
  const toggleLang = () => setLang((l) => (l === 'en' ? 'al' : 'en'))
  const close = useCallback(() => setOpen(false), [])
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  useEffect(() => { if (isDesktop) setOpen(false) }, [isDesktop]) // drawer is mobile-only

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top)] border-b transition-colors duration-500 ease-luxe motion-reduce:transition-none
          ${scrolled ? 'bg-alabaster/90 backdrop-blur-md text-walnut border-sand' : 'bg-transparent text-alabaster border-transparent'}`}
      >
        <div className="max-w-page mx-auto h-16 lg:h-20 pl-5 pr-3 sm:px-6 lg:px-10 flex items-center justify-between gap-2">
          <Brand compact />

          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} href={href} className="navlink">{label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 lg:gap-4 shrink-0">
            <LangToggle lang={lang} onToggle={toggleLang} />
            <a href="#investment" className="btn-solid hidden lg:inline-flex !min-h-[44px] !py-0 !px-6">Enquire</a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu" aria-expanded={open}
              className="lg:hidden w-11 h-11 flex items-center justify-center"
            >
              <Icon d={MENU} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} lang={lang} onToggleLang={toggleLang} />
    </>
  )
}
