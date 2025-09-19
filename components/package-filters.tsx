"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Filter, X } from "lucide-react"

export function PackageFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [duration, setDuration] = useState("")
  const [budget, setBudget] = useState("")
  const [type, setType] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const clearFilters = () => {
    setSearchTerm("")
    setDuration("")
    setBudget("")
    setType("")
  }

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search packages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Toggle for Mobile */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </Button>

          {/* Filters */}
          <div className={`flex flex-col sm:flex-row lg:flex-row gap-4 ${showFilters ? "block" : "hidden lg:flex"}`}>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">1-3 days</SelectItem>
                <SelectItem value="medium">4-7 days</SelectItem>
                <SelectItem value="long">8+ days</SelectItem>
              </SelectContent>
            </Select>

            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="budget">Under PKR 30K</SelectItem>
                <SelectItem value="mid">PKR 30K-60K</SelectItem>
                <SelectItem value="luxury">PKR 60K+</SelectItem>
              </SelectContent>
            </Select>

            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="couple">Couple</SelectItem>
                <SelectItem value="solo">Solo</SelectItem>
                <SelectItem value="group">Group</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={clearFilters} className="flex items-center space-x-2 bg-transparent">
              <X className="w-4 h-4" />
              <span>Clear</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
