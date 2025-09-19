import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Download, Mail, Calendar, MapPin, Users, Phone } from "lucide-react"
import Link from "next/link"

export function BookingConfirmation() {
  const bookingDetails = {
    bookingId: "SNT-2024-001234",
    packageName: "Northern Areas Explorer",
    destinations: ["Hunza", "Skardu", "Gilgit"],
    duration: "7 days / 6 nights",
    departureDate: "2024-04-15",
    returnDate: "2024-04-22",
    travelers: 2,
    totalAmount: 143000,
    status: "Confirmed",
    paymentStatus: "Paid",
  }

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Thank you for choosing SafarNama Travels. Your adventure awaits!
          </p>
        </div>

        {/* Booking Details Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Booking Details</CardTitle>
              <Badge className="bg-green-100 text-green-800">{bookingDetails.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Booking ID */}
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
                <p className="text-2xl font-bold text-primary">{bookingDetails.bookingId}</p>
              </div>
            </div>

            {/* Package Info */}
            <div>
              <h3 className="font-semibold text-lg mb-3">{bookingDetails.packageName}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{bookingDetails.destinations.join(", ")}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{bookingDetails.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>
                    {new Date(bookingDetails.departureDate).toLocaleDateString()} -{" "}
                    {new Date(bookingDetails.returnDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{bookingDetails.travelers} Travelers</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Payment Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Payment Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Total Amount:</span>
                    <span className="font-semibold">PKR {bookingDetails.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Status:</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {bookingDetails.paymentStatus}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Contact Information</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>+92 300 1234567</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>info@safarnamatravels.com</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button className="flex items-center justify-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download Invoice</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2 bg-transparent">
            <Mail className="w-4 h-4" />
            <span>Email Confirmation</span>
          </Button>
          <Link href="/dashboard">
            <Button variant="outline" className="w-full flex items-center justify-center space-x-2 bg-transparent">
              <Users className="w-4 h-4" />
              <span>View Dashboard</span>
            </Button>
          </Link>
        </div>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">1</span>
                </div>
                <div>
                  <h4 className="font-medium">Confirmation Email</h4>
                  <p className="text-sm text-muted-foreground">
                    You'll receive a detailed confirmation email with your itinerary within 24 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">2</span>
                </div>
                <div>
                  <h4 className="font-medium">Pre-Trip Briefing</h4>
                  <p className="text-sm text-muted-foreground">
                    Our team will contact you 7 days before departure for a detailed briefing.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-primary">3</span>
                </div>
                <div>
                  <h4 className="font-medium">Travel Documents</h4>
                  <p className="text-sm text-muted-foreground">
                    Ensure your ID/passport is valid and bring printed copies of your booking confirmation.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support Contact */}
        <div className="text-center mt-8 p-6 bg-muted/30 rounded-lg">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <p className="text-muted-foreground mb-4">
            Our customer support team is available 24/7 to assist you with any questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Phone className="w-4 h-4" />
              <span>Call Support</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Mail className="w-4 h-4" />
              <span>Email Support</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
