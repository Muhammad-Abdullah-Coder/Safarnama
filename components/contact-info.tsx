import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Contact Details */}
      <Card>
        <CardHeader>
          <CardTitle>Get in Touch</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Office Address</h4>
              <p className="text-muted-foreground">
                123 Travel Street, Gulberg III
                <br />
                Lahore, Punjab 54000
                <br />
                Pakistan
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Phone Numbers</h4>
              <div className="space-y-1 text-muted-foreground">
                <p>+92 300 1234567 (Mobile)</p>
                <p>+92 42 1234567 (Office)</p>
                <p>+92 300 7654321 (WhatsApp)</p>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Email Addresses</h4>
              <div className="space-y-1 text-muted-foreground">
                <p>info@safarnamatravels.com</p>
                <p>bookings@safarnamatravels.com</p>
                <p>support@safarnamatravels.com</p>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Business Hours</h4>
              <div className="space-y-1 text-muted-foreground">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
                <p className="text-sm text-primary">24/7 Emergency Support Available</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Media */}
      <Card>
        <CardHeader>
          <CardTitle>Follow Us</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Stay connected with us on social media for travel inspiration, updates, and exclusive offers.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center justify-center space-x-2 bg-transparent">
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2 bg-transparent">
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2 bg-transparent">
              <Twitter className="w-4 h-4" />
              <span>Twitter</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2 bg-transparent">
              <Youtube className="w-4 h-4" />
              <span>YouTube</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start">
            <Phone className="w-4 h-4 mr-2" />
            Call Now for Immediate Assistance
          </Button>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <Mail className="w-4 h-4 mr-2" />
            Request a Custom Quote
          </Button>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <MapPin className="w-4 h-4 mr-2" />
            Schedule Office Visit
          </Button>
        </CardContent>
      </Card>

      {/* Map Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Find Us</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Interactive Map</p>
              <p className="text-sm text-muted-foreground">123 Travel Street, Lahore</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
