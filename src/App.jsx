import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import HeroVideo from './components/HeroVideo.jsx'
import IntroStatement from './components/IntroStatement.jsx'
import GallerySections from './components/GallerySections.jsx'
import SuitesSection from './components/SuitesSection.jsx'
import BookingBar from './components/BookingBar.jsx'
import ConfirmationModal from './components/ConfirmationModal.jsx'
import Footer from './components/Footer.jsx'
import MobileBottomBar from './components/MobileBottomBar.jsx'
import { ROOMS } from './data/rooms.js'

export default function App() {
  const [room, setRoom] = useState(ROOMS[0].id)
  const [flashKey, setFlashKey] = useState(0)
  const [booking, setBooking] = useState(null)
  const closeModal = useCallback(() => setBooking(null), [])

  const selectSuite = (id) => {
    setRoom(id)
    setFlashKey((k) => k + 1)
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative w-full">
      <Navbar />
      <HeroVideo />
      <IntroStatement />
      {/* Anchor wrappers for the new nav. The sections inside are placeholders until Steps 3–5 replace them. */}
      <div id="lifestyle"><GallerySections /></div>
      <div id="residences"><SuitesSection selectedRoom={room} onSelect={selectSuite} /></div>
      <div id="investment"><BookingBar room={room} onRoomChange={setRoom} flashKey={flashKey} onSubmit={setBooking} /></div>
      <Footer />
      <MobileBottomBar />
      <ConfirmationModal booking={booking} onClose={closeModal} />
    </div>
  )
}
