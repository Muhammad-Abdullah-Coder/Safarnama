"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Search } from "lucide-react"

// Dummy travel packages data
const allPackages = [
  { id: 1, destination: "Lahore", title: "Historical Lahore Tour", price: "PKR 25,000", duration: "3 Days" },
  { id: 2, destination: "Murree", title: "Snowy Murree Escape", price: "PKR 18,000", duration: "2 Days" },
  { id: 3, destination: "Hunza", title: "Explore Hunza Valley", price: "PKR 40,000", duration: "5 Days" },
  { id: 4, destination: "Karachi", title: "Karachi Beach Trip", price: "PKR 22,000", duration: "3 Days" },
]

export function HeroSection() {
  const [destination, setDestination] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [travelers, setTravelers] = useState("")
  const [filtered, setFiltered] = useState([])
  const [hasSearched, setHasSearched] = useState(false) // ✅ new

  const handleSearch = () => {
    setHasSearched(true) // ✅ mark search done

    if (!destination || !checkIn || !travelers) {
      setFiltered([])
      return
    }

    const results = allPackages.filter(pkg =>
      pkg.destination.toLowerCase().includes(destination.toLowerCase())
    )

    setFiltered(results)
  }

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/placeholder-xl2dn.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Your Journey Begins Here</h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8">
          Discover amazing destinations and create unforgettable memories with SafarNama Travels
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-lg p-6 shadow-2xl max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Users className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Select value={travelers} onValueChange={setTravelers}>
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Travelers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Traveler</SelectItem>
                  <SelectItem value="2">2 Travelers</SelectItem>
                  <SelectItem value="3">3 Travelers</SelectItem>
                  <SelectItem value="4">4 Travelers</SelectItem>
                  <SelectItem value="5+">5+ Travelers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full flex items-center justify-center space-x-2"
              onClick={handleSearch}
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </Button>
          </div>
        </div>

        {/* Filtered Results */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {hasSearched && filtered.length === 0 && (
            <p className="text-white text-lg mt-4">No packages found</p>
          )}

          {filtered.map(pkg => (
            <div
              key={pkg.id}
              className="bg-white rounded-xl shadow-xl p-6 text-left"
            >
              <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
              <p className="text-gray-700 mb-1">📍 {pkg.destination}</p>
              <p className="text-gray-700 mb-1">⏳ {pkg.duration}</p>
              <p className="text-gray-700 font-semibold">💰 {pkg.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
