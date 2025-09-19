"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Ahmed Hassan",
    location: "Karachi, Pakistan",
    rating: 5,
    text: "SafarNama Travels made our family trip to Northern Areas absolutely perfect. The arrangements were flawless and the guides were incredibly knowledgeable. Highly recommended!",
    image: "/placeholder-g98c7.png",
  },
  {
    id: 2,
    name: "Sarah Khan",
    location: "Lahore, Pakistan",
    rating: 5,
    text: "Our honeymoon trip to Hunza was magical. The team at SafarNama took care of every detail, allowing us to focus on creating beautiful memories together.",
    image: "/placeholder-xmi9e.png",
  },
  {
    id: 3,
    name: "Michael Johnson",
    location: "London, UK",
    rating: 5,
    text: "As an international tourist, I was amazed by the professionalism and hospitality. The cultural tour of Lahore exceeded all my expectations. Pakistan is truly beautiful!",
    image: "/placeholder-luwdp.png",
  },
  {
    id: 4,
    name: "Fatima Ali",
    location: "Islamabad, Pakistan",
    rating: 5,
    text: "Solo female traveler here - felt completely safe and well-cared for throughout my journey. The women-friendly accommodations and guides made all the difference.",
    image: "/placeholder-eursn.png",
  },
  {
    id: 5,
    name: "David Chen",
    location: "Toronto, Canada",
    rating: 5,
    text: "The K2 base camp trek was the adventure of a lifetime. Professional guides, excellent equipment, and breathtaking views. Worth every penny!",
    image: "/placeholder-svvw8.png",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Travelers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers who have experienced the magic of
            traveling with SafarNama
          </p>
        </div>

        <div className="relative">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Quote className="w-12 h-12 text-primary mx-auto mb-6" />

                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-lg md:text-xl text-foreground mb-8 text-pretty">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-foreground">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].location}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-transparent"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-transparent"
            onClick={nextTestimonial}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
