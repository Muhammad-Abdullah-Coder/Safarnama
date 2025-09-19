import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Clock, Camera, Mountain, Utensils, Bed } from "lucide-react"

// Mock data - in real app this would come from API/database
const destinationData = {
  1: {
    name: "Hunza Valley",
    location: "Gilgit-Baltistan",
    category: "Mountains",
    rating: 4.9,
    reviews: 234,
    images: [
      "/placeholder.svg?key=hunza-main",
      "/placeholder.svg?key=hunza-2",
      "/placeholder.svg?key=hunza-3",
      "/placeholder.svg?key=hunza-4",
    ],
    description:
      "Hunza Valley is a mountainous valley in the northern part of the Gilgit-Baltistan region of Pakistan. The valley is home to the Hunza people, who have their own unique culture and language. The valley is known for its stunning natural beauty, with snow-capped peaks, glaciers, and crystal-clear rivers.",
    highlights: [
      "Karimabad - Historic capital with stunning views",
      "Baltit Fort - 700-year-old ancient fort",
      "Attabad Lake - Turquoise glacial lake",
      "Passu Cones - Dramatic pointed peaks",
      "Altit Fort - UNESCO World Heritage site",
      "Duikar - Traditional Hunza village",
    ],
    bestTime: "April to October",
    duration: "5-7 days recommended",
    difficulty: "Easy to Moderate",
    activities: ["Photography", "Hiking", "Cultural Tours", "Sightseeing"],
    accommodation: ["Luxury Hotels", "Guest Houses", "Camping"],
    cuisine: ["Traditional Hunza Food", "Pakistani Cuisine", "Continental"],
    packages: [
      { name: "Hunza Explorer", duration: "5 days", price: 45000 },
      { name: "Hunza Cultural Tour", duration: "7 days", price: 55000 },
    ],
  },
}

interface DestinationDetailsProps {
  destinationId: string
}

export function DestinationDetails({ destinationId }: DestinationDetailsProps) {
  const destination = destinationData[destinationId as keyof typeof destinationData] || destinationData[1]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div className="lg:col-span-2">
          <img
            src={destination.images[0] || "/placeholder.svg"}
            alt={destination.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          {destination.images.slice(1, 4).map((image, index) => (
            <img
              key={index}
              src={image || "/placeholder.svg"}
              alt={`${destination.name} ${index + 2}`}
              className="w-full h-28 lg:h-28 object-cover rounded-lg"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">{destination.location}</span>
              <Badge variant="outline">{destination.category}</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{destination.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{destination.rating}</span>
                <span className="text-muted-foreground">({destination.reviews} reviews)</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About {destination.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{destination.description}</p>
            </CardContent>
          </Card>

          {/* Highlights */}
          <Card>
            <CardHeader>
              <CardTitle>Top Attractions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {destination.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Camera className="w-5 h-5 text-primary mt-0.5" />
                    <span className="text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activities & Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mountain className="w-5 h-5 text-primary" />
                  <span>Activities</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {destination.activities.map((activity, index) => (
                    <Badge key={index} variant="secondary" className="mr-1 mb-1">
                      {activity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bed className="w-5 h-5 text-primary" />
                  <span>Stay Options</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {destination.accommodation.map((acc, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      • {acc}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Utensils className="w-5 h-5 text-primary" />
                  <span>Cuisine</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {destination.cuisine.map((food, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      • {food}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle>Travel Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Best Time to Visit</span>
                <span className="font-medium">{destination.bestTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Recommended Duration</span>
                <span className="font-medium">{destination.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Difficulty Level</span>
                <span className="font-medium">{destination.difficulty}</span>
              </div>
            </CardContent>
          </Card>

          {/* Available Packages */}
          <Card>
            <CardHeader>
              <CardTitle>Available Packages</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {destination.packages.map((pkg, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{pkg.name}</h4>
                    <span className="text-lg font-bold text-primary">PKR {pkg.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-3">
                    <Clock className="w-4 h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                  <Button className="w-full" size="sm">
                    Book This Package
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help Planning?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Our travel experts are here to help you plan the perfect trip.
              </p>
              <Button className="w-full">Contact Travel Expert</Button>
              <Button variant="outline" className="w-full bg-transparent">
                Request Custom Quote
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
