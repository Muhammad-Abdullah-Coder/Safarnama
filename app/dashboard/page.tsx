import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DashboardContent } from "@/components/dashboard-content"

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <DashboardContent />
      <Footer />
    </main>
  )
}
