import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DestinationsGrid } from "@/components/destinations-grid"
import { DestinationFilters } from "@/components/destination-filters"

export default function DestinationsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Explore Destinations</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most beautiful places in Pakistan with our carefully curated destinations
          </p>
        </div>
      </section>

      {/* Filters and Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationFilters />
          <DestinationsGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
