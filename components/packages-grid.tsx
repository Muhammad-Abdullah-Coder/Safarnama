import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Users, MapPin, Check } from "lucide-react"
import Link from "next/link"

const packages = [
  {
    id: 1,
    name: "Northern Areas Explorer",
    destinations: ["Hunza", "Skardu", "Gilgit"],
    duration: "7 days / 6 nights",
    groupSize: "4-12 people",
    price: 65000,
    originalPrice: 75000,
    rating: 4.9,
    reviews: 156,
    image: "IMAGES.north",
    type: "Adventure",
    includes: ["Accommodation", "Transportation", "Meals", "Guide"],
    highlights: ["K2 Base Camp View", "Hunza Valley", "Skardu Lakes", "Local Culture"],
    bestseller: true,
  },
  {
    id: 2,
    name: "Romantic Murree Getaway",
    destinations: ["Murree", "Nathia Gali", "Ayubia"],
    duration: "3 days / 2 nights",
    groupSize: "2 people",
    price: 28000,
    originalPrice: 32000,
    rating: 4.7,
    reviews: 89,
    image: "/placeholder.svg?key=murree2",
    type: "Couple",
    includes: ["Luxury Hotel", "Private Car", "Candlelight Dinner", "Spa"],
    highlights: ["Mall Road", "Chair Lift", "Pine Forest", "Mountain Views"],
    bestseller: false,
  },
  {
    id: 3,
    name: "Cultural Lahore Heritage",
    destinations: ["Lahore", "Sheikhupura"],
    duration: "4 days / 3 nights",
    groupSize: "2-20 people",
    price: 35000,
    originalPrice: 40000,
    rating: 4.8,
    reviews: 234,
    image: "/placeholder.svg?key=lahore2",
    type: "Cultural",
    includes: ["Heritage Hotels", "Local Transport", "Food Tours", "Guide"],
    highlights: ["Badshahi Mosque", "Lahore Fort", "Food Street", "Bazaars"],
    bestseller: true,
  },
  {
    id: 4,
    name: "Karachi Coastal Experience",
    destinations: ["Karachi", "Hawke's Bay"],
    duration: "3 days / 2 nights",
    groupSize: "2-15 people",
    price: 32000,
    originalPrice: 38000,
    rating: 4.5,
    reviews: 67,
    image: "/placeholder.svg?key=karachi2",
    type: "Coastal",
    includes: ["Beach Resort", "City Tours", "Boat Ride", "Seafood"],
    highlights: ["Clifton Beach", "Port Grand", "Mohatta Palace", "Mangroves"],
    bestseller: false,
  },
  {
    id: 5,
    name: "Swat Valley Paradise",
    destinations: ["Mingora", "Kalam", "Malam Jabba"],
    duration: "5 days / 4 nights",
    groupSize: "2-18 people",
    price: 45000,
    originalPrice: 52000,
    rating: 4.6,
    reviews: 123,
    image: "/placeholder.svg?key=swat2",
    type: "Nature",
    includes: ["Mountain Lodge", "4WD Transport", "Trekking Gear", "Guide"],
    highlights: ["Ushu Forest", "White Palace", "River Rafting", "Skiing"],
    bestseller: false,
  },
  {
    id: 6,
    name: "Family Fun Islamabad",
    destinations: ["Islamabad", "Taxila", "Khanpur"],
    duration: "4 days / 3 nights",
    groupSize: "4-25 people",
    price: 38000,
    originalPrice: 45000,
    rating: 4.4,
    reviews: 178,
    image: "/placeholder.svg?key=isb1",
    type: "Family",
    includes: ["Family Hotel", "Theme Parks", "Museums", "Activities"],
    highlights: ["Faisal Mosque", "Lok Virsa", "Daman-e-Koh", "Lake View"],
    bestseller: true,
  },
]

export function PackagesGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {packages.map((pkg) => (
        <Card key={pkg.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
          <div className="relative">
            <img
              src={pkg.image || "/placeholder.svg"}
              alt={pkg.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              {pkg.bestseller && <Badge className="bg-red-500 text-white">Bestseller</Badge>}
              <Badge variant="secondary">{pkg.type}</Badge>
            </div>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{pkg.rating}</span>
            </div>
          </div>

          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-xl mb-2">{pkg.name}</CardTitle>
                <div className="flex items-center space-x-1 text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{pkg.destinations.join(", ")}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">PKR {pkg.price.toLocaleString()}</div>
                {pkg.originalPrice > pkg.price && (
                  <div className="text-sm text-muted-foreground line-through">
                    PKR {pkg.originalPrice.toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{pkg.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{pkg.groupSize}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>{pkg.reviews} reviews</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Package Includes:</h4>
              <div className="grid grid-cols-2 gap-2">
                {pkg.includes.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Highlights:</h4>
              <div className="flex flex-wrap gap-1">
                {pkg.highlights.map((highlight, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link href={`/booking?package=${pkg.id}`} className="flex-1">
                <Button className="w-full">Book Now</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
