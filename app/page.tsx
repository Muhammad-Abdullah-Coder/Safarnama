import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedDestinations } from "@/components/featured-destinations"
import { DestinationQuiz } from "@/components/destination-quiz"
import { AboutSection } from "@/components/about-section"
import { Testimonials } from "@/components/testimonials"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedDestinations />
      <DestinationQuiz />
      <AboutSection />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
