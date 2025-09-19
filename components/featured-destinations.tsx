import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MapPin } from "lucide-react"
import Link from "next/link"

const destinations = [
  {
    id: 1,
    name: "Northern Areas",
    location: "Hunza, Skardu, Gilgit",
    image: "/placeholder-2erkw.png",
    rating: 4.9,
    reviews: 234,
    price: "From PKR 45,000",
    description: "Experience the breathtaking beauty of Pakistan's northern mountains",
  },
  {
    id: 2,
    name: "Murree Hills",
    location: "Punjab, Pakistan",
    image: "/placeholder-tzx3c.png",
    rating: 4.7,
    reviews: 189,
    price: "From PKR 25,000",
    description: "Perfect hill station getaway for families and couples",
  },
  {
    id: 3,
    name: "Karachi Coast",
    location: "Sindh, Pakistan",
    image: "/placeholder-nmv5k.png",
    rating: 4.5,
    reviews: 156,
    price: "From PKR 35,000",
    description: "Explore the vibrant coastal city and its rich culture",
  },
  {
    id: 4,
    name: "Lahore Heritage",
    location: "Punjab, Pakistan",
    image: "/placeholder-akqqh.png",
    rating: 4.8,
    reviews: 298,
    price: "From PKR 30,000",
    description: "Discover the cultural heart of Pakistan with rich history",
  },
]

export function FeaturedDestinations() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Destinations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most beautiful places in Pakistan with our carefully curated travel packages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <Card key={destination.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center space-x-1 text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{destination.location}</span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">{destination.name}</h3>

                <p className="text-sm text-muted-foreground mb-3">{destination.description}</p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{destination.reviews} reviews</span>
                  <span className="text-lg font-bold text-primary">{destination.price}</span>
                </div>

                <Link href={`/destinations/${destination.id}`}>  
                  <Button className="w-full">View Detailss</Button>
                </Link>  
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
