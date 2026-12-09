import { useEffect, useState } from 'react'
import { ROOMS } from '../data/rooms.js'

const DAY = 864e5
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = (v) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d) }
const startOfToday = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t }

const Label = ({ children }) => <span className="eyebrow block !text-muted">{children}</span>
const cell = 'p-6 border-b lg:border-b-0 lg:border-r hair block'

export default function BookingBar({ room, onRoomChange, flashKey, onSubmit }) {
  const today = startOfToday()
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState(2)
  const [error, setError] = useState('')
  const [flash, setFlash] = useState(false)

  const minOut = checkin ? iso(new Date(parse(checkin).getTime() + DAY)) : iso(new Date(today.getTime() + DAY))

  useEffect(() => {
    if (!flashKey) return
    setFlash(true)
    const t = setTimeout(() => setFlash(false), 1400)
    return () => clearTimeout(t)
  }, [flashKey])

  const changeCheckin = (v) => {
    setCheckin(v); setError('')
    if (v && checkout && parse(checkout) <= parse(v)) setCheckout(iso(new Date(parse(v).getTime() + DAY)))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!checkin || !checkout) return setError('Please choose both your arrival and departure dates.')
    const a = parse(checkin), b = parse(checkout)
    if (a < today) return setError('Arrival cannot be in the past.')
    if (b <= a) return setError('Departure must be after your arrival date.')
    setError('')
    onSubmit({ room: ROOMS.find((r) => r.id === room), checkin: a, checkout: b, guests })
  }

  return (
    <section id="reserve" className="py-[72px] lg:py-[120px] px-6 lg:px-10 bg-surface2">
      <div className="max-w-[1100px] mx-auto text-center">
        <p className="eyebrow">Reservations</p>
        <h2 className="mt-5" style={{ fontSize: 'clamp(34px,5vw,60px)' }}>Begin your stay.</h2>
        <form id="booking-form" onSubmit={submit} noValidate
          className={`mt-12 grid sm:grid-cols-2 lg:grid-cols-5 border hair text-left ${flash ? 'flash' : ''}`}>
          <label className={cell}>
            <Label>Check-in</Label>
            <input type="date" required min={iso(today)} value={checkin} onChange={(e) => changeCheckin(e.target.value)} className="field mt-2 w-full outline-none text-[17px]" />
          </label>
          <label className={cell}>
            <Label>Check-out</Label>
            <input type="date" required min={minOut} value={checkout} onChange={(e) => { setCheckout(e.target.value); setError('') }} className="field mt-2 w-full outline-none text-[17px]" />
          </label>
          <label className={cell}>
            <Label>Guests</Label>
            <select value={guests} onChange={(e) => setGuests(+e.target.value)} className="field mt-2 w-full outline-none text-[17px]">
              {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}
            </select>
          </label>
          <label className={`${cell} sm:border-b-0`}>
            <Label>Suite</Label>
            <select value={room} onChange={(e) => onRoomChange(e.target.value)} className="field mt-2 w-full outline-none text-[17px]">
              {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          <button type="submit" className="btn-solid !py-0 min-h-[84px] sm:col-span-2 lg:col-span-1">Check availability</button>
          {error && (
            <p role="alert" className="sm:col-span-2 lg:col-span-5 px-6 py-3 border-t hair text-[13px] tracking-[.06em] text-[#E7A58B]">{error}</p>
          )}
        </form>
      </div>
    </section>
  )
}
