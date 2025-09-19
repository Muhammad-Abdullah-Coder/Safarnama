import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogGrid } from "@/components/blog-grid"
import { BlogFilters } from "@/components/blog-filters"

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Travel Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover travel tips, destination guides, and inspiring stories from fellow travelers
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogFilters />
          <BlogGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
