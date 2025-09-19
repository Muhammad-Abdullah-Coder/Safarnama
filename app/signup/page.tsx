import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SignupForm } from "@/components/signup-form"

export default function SignupPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-16 bg-muted/30">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join SafarNama and start your journey</p>
          </div>

          <SignupForm />
        </div>
      </section>

      <Footer />
    </main>
  )
}
