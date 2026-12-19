import { useMemo, useState } from 'react'
import { services } from './data/siteData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryStrip from './components/CategoryStrip'
import EstimateBar from './components/EstimateBar'
import GlamMenu from './components/GlamMenu'
import Portfolio from './components/Portfolio'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  const [quantities, setQuantities] = useState({})
  const [bookingOpen, setBookingOpen] = useState(false)

  const setQuantity = (id, n) => setQuantities((q) => ({ ...q, [id]: n }))

  const total = useMemo(
    () => services.reduce((sum, s) => sum + s.price * (quantities[s.id] || 0), 0),
    [quantities]
  )

  const openBooking = () => setBookingOpen(true)

  return (
    <>
      <Navbar />
      <main>
        <Hero onBook={openBooking} />
        <CategoryStrip />
        <div className="bg-blush-100">
          <EstimateBar total={total} onBook={openBooking} />
        </div>
        <GlamMenu quantities={quantities} setQuantity={setQuantity} />
        <Portfolio />
        <Reviews />
      </main>
      <Footer />
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        quantities={quantities}
        total={total}
      />
    </>
  )
}
