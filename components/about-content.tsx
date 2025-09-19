import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Award, Clock, Heart, Globe, Mountain, Star } from "lucide-react"

const teamMembers = [
  {
    name: "Ahmed Hassan",
    role: "Founder & CEO",
    experience: "15+ years",
    image: "/placeholder.svg?key=team1",
    bio: "Passionate traveler and entrepreneur with extensive experience in Pakistan's tourism industry.",
  },
  {
    name: "Sarah Khan",
    role: "Head of Operations",
    experience: "12+ years",
    image: "/placeholder.svg?key=team2",
    bio: "Expert in travel logistics and customer service, ensuring seamless travel experiences.",
  },
  {
    name: "Ali Raza",
    role: "Adventure Guide",
    experience: "10+ years",
    image: "/placeholder.svg?key=team3",
    bio: "Professional mountaineer and guide specializing in northern Pakistan expeditions.",
  },
  {
    name: "Fatima Ali",
    role: "Cultural Specialist",
    experience: "8+ years",
    image: "/placeholder.svg?key=team4",
    bio: "Cultural historian and guide passionate about sharing Pakistan's rich heritage.",
  },
]

const achievements = [
  { icon: Users, number: "5000+", label: "Happy Travelers" },
  { icon: Award, number: "50+", label: "Awards Won" },
  { icon: Globe, number: "25+", label: "Destinations" },
  { icon: Star, number: "4.9", label: "Average Rating" },
]

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Your safety is our top priority with comprehensive insurance and experienced guides.",
  },
  {
    icon: Heart,
    title: "Authentic Experiences",
    description: "We create genuine connections with local communities and authentic cultural experiences.",
  },
  {
    icon: Mountain,
    title: "Adventure Spirit",
    description: "We embrace the spirit of adventure while maintaining the highest safety standards.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support to assist you throughout your journey.",
  },
]

export function AboutContent() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About SafarNama Travels</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              For over a decade, we've been crafting unforgettable journeys across Pakistan, showcasing the natural
              beauty and rich cultural heritage of our beloved country.
            </p>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <achievement.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">{achievement.number}</div>
                  <div className="text-sm text-muted-foreground">{achievement.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  SafarNama Travels was born from a simple dream: to share the incredible beauty and hospitality of
                  Pakistan with the world. Founded in 2013 by Ahmed Hassan, a passionate traveler and mountaineer, our
                  company started as a small local guide service in the northern areas.
                </p>
                <p>
                  Over the years, we've grown into Pakistan's leading travel company, but our core mission remains
                  unchanged: to provide authentic, safe, and memorable travel experiences that showcase the true spirit
                  of Pakistan.
                </p>
                <p>
                  Today, we're proud to have served thousands of travelers from around the world, each carrying with
                  them unforgettable memories and a deeper appreciation for Pakistan's natural wonders and cultural
                  richness.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?key=about-story"
                alt="SafarNama Travels Story"
                className="rounded-lg shadow-lg w-full h-auto"
              />
              <Card className="absolute -bottom-6 -left-6 bg-white shadow-xl">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">2013</div>
                    <div className="text-sm text-muted-foreground">Founded</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape every experience we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our experienced team of travel experts and local guides are passionate about creating exceptional
              experiences for every traveler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <Badge variant="secondary" className="mb-3">
                    {member.experience}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-primary" />
                  <span>Our Mission</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To showcase the incredible beauty, rich culture, and warm hospitality of Pakistan through safe,
                  authentic, and memorable travel experiences. We strive to connect travelers with the true essence of
                  Pakistan while supporting local communities and promoting sustainable tourism.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-primary" />
                  <span>Our Vision</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be recognized as Pakistan's premier travel company, known for exceptional service, authentic
                  experiences, and responsible tourism practices. We envision a future where Pakistan is celebrated
                  worldwide as a must-visit destination for adventurous and culturally curious travelers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
