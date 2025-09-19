import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BookingConfirmation } from "@/components/booking-confirmation"

export default function BookingConfirmationPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <BookingConfirmation />
      <Footer />
    </main>
  )
}
