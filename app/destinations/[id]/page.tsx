import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DestinationDetails } from "@/components/destination-details"

export default function DestinationDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen">
      <Navbar />
      <DestinationDetails destinationId={params.id} />
      <Footer />
    </main>
  )
}
