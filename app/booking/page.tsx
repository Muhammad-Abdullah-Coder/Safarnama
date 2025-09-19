import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"

export default function BookingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="py-12 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Book Your Trip</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete your booking details and get ready for an amazing journey
          </p>
        </div>
      </section>

      <BookingForm />
      <Footer />
    </main>
  )
}
