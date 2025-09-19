import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, ArrowRight } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tips for First-Time Travelers to Northern Pakistan",
    excerpt:
      "Planning your first trip to the northern areas? Here are the essential tips you need to know for a safe and memorable journey.",
    content: "Northern Pakistan offers some of the most breathtaking landscapes in the world...",
    category: "Travel Tips",
    author: "Sarah Khan",
    publishDate: "2024-03-15",
    readTime: "5 min read",
    image: "/placeholder.svg?key=blog1",
    featured: true,
  },
  {
    id: 2,
    title: "Hidden Gems of Hunza Valley: Beyond the Tourist Trail",
    excerpt: "Discover the lesser-known attractions and local secrets that make Hunza Valley truly special.",
    content: "While most tourists visit the famous spots in Hunza...",
    category: "Destinations",
    author: "Ahmed Hassan",
    publishDate: "2024-03-12",
    readTime: "7 min read",
    image: "/placeholder.svg?key=blog2",
    featured: false,
  },
  {
    id: 3,
    title: "A Food Lover's Guide to Lahore: Must-Try Dishes and Where to Find Them",
    excerpt: "Explore the rich culinary heritage of Lahore with our comprehensive food guide.",
    content: "Lahore is not just the cultural capital of Pakistan...",
    category: "Food & Cuisine",
    author: "Fatima Ali",
    publishDate: "2024-03-10",
    readTime: "6 min read",
    image: "/placeholder.svg?key=blog3",
    featured: true,
  },
  {
    id: 4,
    title: "Trekking in Pakistan: A Beginner's Guide to Mountain Adventures",
    excerpt: "Everything you need to know about trekking in Pakistan's magnificent mountain ranges.",
    content: "Pakistan is home to some of the world's highest peaks...",
    category: "Adventure",
    author: "Ali Raza",
    publishDate: "2024-03-08",
    readTime: "8 min read",
    image: "/placeholder.svg?key=blog4",
    featured: false,
  },
  {
    id: 5,
    title: "Cultural Etiquette: Respecting Local Customs While Traveling in Pakistan",
    excerpt: "Learn about Pakistani culture and customs to ensure respectful and meaningful interactions.",
    content: "Understanding local customs and traditions is essential...",
    category: "Culture",
    author: "Zara Ahmed",
    publishDate: "2024-03-05",
    readTime: "4 min read",
    image: "/placeholder.svg?key=blog5",
    featured: false,
  },
  {
    id: 6,
    title: "Best Time to Visit Different Regions of Pakistan",
    excerpt: "A comprehensive guide to planning your trip based on weather patterns and seasonal attractions.",
    content: "Pakistan's diverse geography means different regions...",
    category: "Travel Tips",
    author: "Hassan Khan",
    publishDate: "2024-03-02",
    readTime: "6 min read",
    image: "/placeholder.svg?key=blog6",
    featured: false,
  },
]

export function BlogGrid() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="space-y-12">
      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-500 text-white">Featured</Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2">{post.title}</h3>

                  <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{post.author}</span>
                    </div>

                    <Link href={`/blog/${post.id}`}>
                      <Button variant="ghost" size="sm" className="group/btn">
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">{post.title}</h3>

                <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    <span>{post.author}</span>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <Button variant="ghost" size="sm" className="group/btn">
                      Read
                      <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg" className="bg-transparent">
          Load More Articles
        </Button>
      </div>
    </div>
  )
}
