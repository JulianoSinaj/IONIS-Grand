import { useEffect, useRef } from 'react'
import Monogram from './Monogram.jsx'

const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })

function Row({ label, children, last }) {
  return (
    <div className={`flex justify-between gap-4 py-3 ${last ? 'items-baseline' : 'border-b hair'}`}>
      <dt className="text-stone">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  )
}

export default function ConfirmationModal({ booking, onClose }) {
  const open = !!booking
  const panel = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const f = panel.current.querySelectorAll('button')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [open, onClose])

  const nights = booking ? Math.round((booking.checkout - booking.checkin) / 864e5) : 0

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-hidden={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`modal-backdrop fixed inset-0 z-[60] flex items-center justify-center p-5 backdrop-blur-[6px] bg-[rgba(13,27,42,.55)] ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
    >
      <div ref={panel} className={`modal-panel relative w-full max-w-lg border border-brass bg-ivory ${open ? '' : 'translate-y-6 scale-[.98]'}`}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center text-[22px] text-stone">×</button>
        {booking && (
          <div className="p-8 sm:p-12 text-center">
            <div className="flex justify-center"><Monogram size={44} /></div>
            <p className="eyebrow mt-6">Request received</p>
            <h3 id="modal-title" className="mt-3 text-[34px] sm:text-[40px] leading-tight">Thank you. Your stay awaits.</h3>
            <dl className="mt-8 text-left text-[15px] border-t hair">
              <Row label="Suite">{booking.room.name}</Row>
              <Row label="Arrival">{fmt(booking.checkin)}</Row>
              <Row label="Departure">{fmt(booking.checkout)}</Row>
              <Row label="Guests">{booking.guests} adult{booking.guests > 1 ? 's' : ''}</Row>
              <Row label="Indicative total" last>
                <span className="font-serif text-[28px] text-brass-deep">${(nights * booking.room.rate).toLocaleString('en-US')}</span>
                <span className="block text-[12px] text-stone">{nights} night{nights > 1 ? 's' : ''} at ${booking.room.rate} per night</span>
              </Row>
            </dl>
            <p className="mt-6 text-[13px] leading-[1.7] text-stone">
              This is a preview request. Our reservations team will confirm availability and final rates by email.
            </p>
            <button ref={closeBtn} type="button" onClick={onClose} className="btn-solid w-full mt-8">Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
