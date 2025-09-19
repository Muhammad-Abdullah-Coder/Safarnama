"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { MapPin, Users, Calendar, DollarSign } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "What type of traveler are you?",
    icon: Users,
    options: [
      { value: "family", label: "Family with kids" },
      { value: "couple", label: "Romantic couple" },
      { value: "solo", label: "Solo adventurer" },
      { value: "friends", label: "Group of friends" },
    ],
  },
  {
    id: 2,
    question: "What's your preferred travel style?",
    icon: MapPin,
    options: [
      { value: "adventure", label: "Adventure & outdoor activities" },
      { value: "cultural", label: "Cultural & historical sites" },
      { value: "relaxation", label: "Relaxation & leisure" },
      { value: "nature", label: "Nature & wildlife" },
    ],
  },
  {
    id: 3,
    question: "How long do you want to travel?",
    icon: Calendar,
    options: [
      { value: "weekend", label: "Weekend (2-3 days)" },
      { value: "week", label: "One week" },
      { value: "extended", label: "2+ weeks" },
      { value: "flexible", label: "I'm flexible" },
    ],
  },
  {
    id: 4,
    question: "What's your budget range?",
    icon: DollarSign,
    options: [
      { value: "budget", label: "Budget (Under PKR 30,000)" },
      { value: "mid", label: "Mid-range (PKR 30,000-60,000)" },
      { value: "luxury", label: "Luxury (PKR 60,000+)" },
      { value: "no-limit", label: "Money is no object" },
    ],
  },
]

const recommendations = {
  "family-cultural-weekend-budget": {
    destination: "Lahore Heritage Tour",
    description: "Perfect family-friendly cultural experience in the heart of Punjab",
    price: "PKR 25,000",
  },
  "couple-relaxation-week-luxury": {
    destination: "Northern Areas Romantic Getaway",
    description: "Luxurious mountain retreat for couples seeking romance and tranquility",
    price: "PKR 85,000",
  },
  "solo-adventure-extended-mid": {
    destination: "K2 Base Camp Trek",
    description: "Ultimate solo adventure for experienced trekkers",
    price: "PKR 55,000",
  },
  default: {
    destination: "Northern Areas Discovery",
    description: "Our most popular package suitable for all types of travelers",
    price: "PKR 45,000",
  },
}

export function DestinationQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResult(false)
  }

  const getRecommendation = () => {
    const key = Object.values(answers).join("-")
    return recommendations[key as keyof typeof recommendations] || recommendations.default
  }

  if (showResult) {
    const recommendation = getRecommendation()
    return (
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-primary">Your Perfect Destination!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{recommendation.destination}</h3>
                <p className="text-muted-foreground mb-4">{recommendation.description}</p>
                <p className="text-2xl font-bold text-primary">Starting from {recommendation.price}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="flex-1 sm:flex-none">
                  Book This Package
                </Button>
                <Button variant="outline" size="lg" onClick={resetQuiz} className="flex-1 sm:flex-none bg-transparent">
                  Take Quiz Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  const question = questions[currentQuestion]
  const Icon = question.icon

  return (
    <section className="py-16 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Find Your Perfect Destination</h2>
          <p className="text-lg text-muted-foreground">
            Answer a few questions and we'll recommend the perfect trip for you
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <CardTitle className="text-xl text-center">{question.question}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <RadioGroup value={answers[currentQuestion] || ""} onValueChange={handleAnswer} className="space-y-3">
              {question.options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between items-center pt-4">
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <Button onClick={nextQuestion} disabled={!answers[currentQuestion]} className="w-full" size="lg">
              {currentQuestion === questions.length - 1 ? "Get My Recommendation" : "Next Question"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
