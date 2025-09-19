import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Clock, Users } from "lucide-react"
import Link from "next/link"

const destinations = [
  {
    id: 1,
    name: "Hunza Valley",
    location: "Gilgit-Baltistan",
    category: "Mountains",
    image: "/placeholder.svg?key=hunza1",
    rating: 4.9,
    reviews: 234,
    price: "From PKR 45,000",
    duration: "5-7 days",
    groupSize: "2-15 people",
    description:
      "Experience the breathtaking beauty of Hunza Valley with its stunning mountain views, ancient forts, and warm hospitality.",
    highlights: ["Karimabad", "Baltit Fort", "Attabad Lake", "Passu Cones"],
    trending: true,
  },
  {
    id: 2,
    name: "Skardu",
    location: "Gilgit-Baltistan",
    category: "Adventure",
    image: "/placeholder.svg?key=skardu1",
    rating: 4.8,
    reviews: 189,
    price: "From PKR 55,000",
    duration: "7-10 days",
    groupSize: "4-12 people",
    description:
      "Gateway to K2 and home to stunning lakes, dramatic landscapes, and world-class trekking opportunities.",
    highlights: ["Shangrila Resort", "Deosai Plains", "Satpara Lake", "K2 Base Camp"],
    trending: false,
  },
  {
    id: 3,
    name: "Murree",
    location: "Punjab",
    category: "Mountains",
    image: "/placeholder.svg?key=murree1",
    rating: 4.5,
    reviews: 456,
    price: "From PKR 25,000",
    duration: "2-3 days",
    groupSize: "2-20 people",
    description:
      "Popular hill station perfect for families, offering cool weather, scenic views, and easy accessibility.",
    highlights: ["Mall Road", "Patriata", "Kashmir Point", "Pindi Point"],
    trending: true,
  },
  {
    id: 4,
    name: "Lahore",
    location: "Punjab",
    category: "Cultural",
    image: "/placeholder.svg?key=lahore1",
    rating: 4.7,
    reviews: 298,
    price: "From PKR 30,000",
    duration: "3-4 days",
    groupSize: "2-25 people",
    description:
      "Cultural heart of Pakistan with magnificent Mughal architecture, vibrant bazaars, and delicious cuisine.",
    highlights: ["Badshahi Mosque", "Lahore Fort", "Shalimar Gardens", "Food Street"],
    trending: false,
  },
  {
    id: 5,
    name: "Karachi",
    location: "Sindh",
    category: "Coastal",
    image: "/placeholder.svg?key=karachi1",
    rating: 4.4,
    reviews: 167,
    price: "From PKR 35,000",
    duration: "3-5 days",
    groupSize: "2-15 people",
    description: "Pakistan's largest city offering beaches, modern attractions, and a vibrant urban culture.",
    highlights: ["Clifton Beach", "Quaid Mausoleum", "Mohatta Palace", "Port Grand"],
    trending: false,
  },
  {
    id: 6,
    name: "Swat Valley",
    location: "Khyber Pakhtunkhwa",
    category: "Mountains",
    image: "/placeholder.svg?key=swat1",
    rating: 4.6,
    reviews: 203,
    price: "From PKR 40,000",
    duration: "4-6 days",
    groupSize: "2-18 people",
    description:
      "Switzerland of Pakistan with lush green valleys, crystal clear rivers, and ancient Buddhist heritage.",
    highlights: ["Kalam Valley", "Malam Jabba", "Ushu Forest", "Mingora"],
    trending: true,
  },
  {
    id: 7,
    name: "Naran Kaghan",
    location: "Khyber Pakhtunkhwa",
    category: "Mountains",
    image: "/placeholder.svg?key=naran1",
    rating: 4.7,
    reviews: 312,
    price: "From PKR 38,000",
    duration: "4-5 days",
    groupSize: "2-20 people",
    description:
      "Spectacular alpine valley with pristine lakes, meadows, and some of the most scenic drives in Pakistan.",
    highlights: ["Saif ul Malook", "Babusar Pass", "Lulusar Lake", "Naran Bazaar"],
    trending: false,
  },
  {
    id: 8,
    name: "Fairy Meadows",
    location: "Gilgit-Baltistan",
    category: "Adventure",
    image: "/placeholder.svg?key=fairy1",
    rating: 4.9,
    reviews: 145,
    price: "From PKR 65,000",
    duration: "6-8 days",
    groupSize: "4-10 people",
    description: "Base camp for Nanga Parbat with stunning mountain views and challenging trekking opportunities.",
    highlights: ["Nanga Parbat View", "Beyal Camp", "Raikot Bridge", "Tato Village"],
    trending: true,
  },
]

export function DestinationsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map((destination) => (
        <Card key={destination.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
          <div className="relative overflow-hidden">
            <img
              src={destination.image || "/placeholder.svg"}
              alt={destination.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4">
              {destination.trending && <Badge className="bg-red-500 text-white">Trending</Badge>}
            </div>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{destination.rating}</span>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="flex items-center space-x-1 text-muted-foreground mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{destination.location}</span>
              <Badge variant="outline" className="ml-auto text-xs">
                {destination.category}
              </Badge>
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-2">{destination.name}</h3>

            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{destination.description}</p>

            <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{destination.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{destination.groupSize}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {destination.highlights.slice(0, 3).map((highlight, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {highlight}
                </Badge>
              ))}
              {destination.highlights.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{destination.highlights.length - 3} more
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">{destination.reviews} reviews</span>
              <span className="text-lg font-bold text-primary">{destination.price}</span>
            </div>

            <Link href={`/destinations/${destination.id}`}>
              <Button className="w-full">View Details</Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
