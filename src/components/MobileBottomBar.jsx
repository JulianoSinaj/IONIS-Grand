import useScrolledPast from '../hooks/useScrolledPast.js'
import { whatsappHref } from '../config/site.js'

// Appear once the hero has (almost) left the screen. Module-level so the hook's effect stays stable.
const heroBottom = () => (document.getElementById('top')?.offsetHeight ?? window.innerHeight) - 80

const Icon = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const BUILDING = 'M4 21V5l8-2v18M12 21V8l8 2v11M3 21h18M7.5 8h1M7.5 12h1M7.5 16h1M15.5 13h1M15.5 17h1'
const CHAT = 'M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z'

/** Slim thumb-zone action bar: mobile only (<768px), after the hero. */
export default function MobileBottomBar() {
  const show = useScrolledPast(heroBottom)

  return (
    <div
      aria-hidden={!show}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-alabaster/90 backdrop-blur-md border-t border-sand pb-safe
        transition-[transform,visibility] duration-500 ease-luxe motion-reduce:transition-none
        ${show ? 'translate-y-0 visible' : 'translate-y-full invisible'}`}
    >
      <nav aria-label="Quick actions" className="grid grid-cols-2 gap-2 px-4 py-2">
        <a href="#residences" className="btn-ghost !px-3 !py-0 gap-2 !tracking-[.14em]">
          <Icon d={BUILDING} />Residences
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn-solid !px-3 !py-0 gap-2 !tracking-[.14em]">
          <Icon d={CHAT} />WhatsApp
        </a>
      </nav>
    </div>
  )
}
