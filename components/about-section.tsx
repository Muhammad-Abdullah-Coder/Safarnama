import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Award, Clock } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your safety is our top priority with experienced guides and comprehensive insurance coverage",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Professional travel consultants with deep local knowledge and years of experience",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized as Pakistan's leading travel company with numerous industry awards",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support to assist you throughout your journey",
  },
]

export function AboutSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why Choose SafarNama Travels?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              With over a decade of experience in the travel industry, SafarNama Travels has been creating unforgettable
              journeys for thousands of satisfied customers. We specialize in showcasing the natural beauty and rich
              cultural heritage of Pakistan to both domestic and international travelers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/professional-travel-team-with-pakistani-mountains-.jpg"
              alt="SafarNama Travels Team"
              className="rounded-lg shadow-lg w-full h-auto"
            />
            <Card className="absolute -bottom-6 -left-6 bg-white shadow-xl">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">10+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </CardContent>
            </Card>
            <Card className="absolute -top-6 -right-6 bg-white shadow-xl">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Travelers</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
