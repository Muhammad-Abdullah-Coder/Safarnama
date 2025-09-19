"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Calendar, Users, MapPin, CreditCard, Shield, Clock } from "lucide-react"

const mockPackage = {
  id: 1,
  name: "Northern Areas Explorer",
  destinations: ["Hunza", "Skardu", "Gilgit"],
  duration: "7 days / 6 nights",
  price: 65000,
  image: "/placeholder.svg?key=booking1",
  includes: ["Accommodation", "Transportation", "Meals", "Guide"],
}

interface TravelerInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  age: string
  gender: string
}

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [selectedDates, setSelectedDates] = useState({
    departure: "",
    return: "",
  })
  const [travelers, setTravelers] = useState<TravelerInfo[]>([
    { firstName: "", lastName: "", email: "", phone: "", age: "", gender: "" },
  ])
  const [specialRequests, setSpecialRequests] = useState("")
  const [emergencyContact, setEmergencyContact] = useState({
    name: "",
    phone: "",
    relationship: "",
  })
  const [paymentMethod, setPaymentMethod] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(false)

  const addTraveler = () => {
    setTravelers([...travelers, { firstName: "", lastName: "", email: "", phone: "", age: "", gender: "" }])
  }

  const removeTraveler = (index: number) => {
    if (travelers.length > 1) {
      setTravelers(travelers.filter((_, i) => i !== index))
    }
  }

  const updateTraveler = (index: number, field: keyof TravelerInfo, value: string) => {
    const updated = travelers.map((traveler, i) => (i === index ? { ...traveler, [field]: value } : traveler))
    setTravelers(updated)
  }

  const calculateTotal = () => {
    const basePrice = mockPackage.price * travelers.length
    const tax = basePrice * 0.1 // 10% tax
    return { basePrice, tax, total: basePrice + tax }
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      step >= stepNumber ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-16 h-1 mx-2 ${step > stepNumber ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Travel Details */}
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>Travel Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="departure">Departure Date</Label>
                      <Input
                        id="departure"
                        type="date"
                        value={selectedDates.departure}
                        onChange={(e) => setSelectedDates({ ...selectedDates, departure: e.target.value })}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div>
                      <Label htmlFor="return">Return Date</Label>
                      <Input
                        id="return"
                        type="date"
                        value={selectedDates.return}
                        onChange={(e) => setSelectedDates({ ...selectedDates, return: e.target.value })}
                        min={selectedDates.departure}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Number of Travelers: {travelers.length}</Label>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button type="button" variant="outline" size="sm" onClick={addTraveler}>
                        Add Traveler
                      </Button>
                      {travelers.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeTraveler(travelers.length - 1)}
                        >
                          Remove Traveler
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={nextStep} disabled={!selectedDates.departure || !selectedDates.return}>
                      Continue to Traveler Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Traveler Information */}
            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Traveler Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {travelers.map((traveler, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h4 className="font-medium mb-4">Traveler {index + 1}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`firstName-${index}`}>First Name</Label>
                          <Input
                            id={`firstName-${index}`}
                            value={traveler.firstName}
                            onChange={(e) => updateTraveler(index, "firstName", e.target.value)}
                            placeholder="Enter first name"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`lastName-${index}`}>Last Name</Label>
                          <Input
                            id={`lastName-${index}`}
                            value={traveler.lastName}
                            onChange={(e) => updateTraveler(index, "lastName", e.target.value)}
                            placeholder="Enter last name"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`email-${index}`}>Email</Label>
                          <Input
                            id={`email-${index}`}
                            type="email"
                            value={traveler.email}
                            onChange={(e) => updateTraveler(index, "email", e.target.value)}
                            placeholder="Enter email address"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`phone-${index}`}>Phone Number</Label>
                          <Input
                            id={`phone-${index}`}
                            value={traveler.phone}
                            onChange={(e) => updateTraveler(index, "phone", e.target.value)}
                            placeholder="+92 300 1234567"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`age-${index}`}>Age</Label>
                          <Select value={traveler.age} onValueChange={(value) => updateTraveler(index, "age", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select age range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="child">Child (0-12)</SelectItem>
                              <SelectItem value="teen">Teen (13-17)</SelectItem>
                              <SelectItem value="adult">Adult (18-64)</SelectItem>
                              <SelectItem value="senior">Senior (65+)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor={`gender-${index}`}>Gender</Label>
                          <Select
                            value={traveler.gender}
                            onValueChange={(value) => updateTraveler(index, "gender", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStep}>
                      Back
                    </Button>
                    <Button onClick={nextStep}>Continue to Additional Details</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Additional Details */}
            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Additional Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="special-requests">Special Requests or Dietary Requirements</Label>
                    <Textarea
                      id="special-requests"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any special requirements, dietary restrictions, or requests..."
                      rows={4}
                    />
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-4">Emergency Contact</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="emergency-name">Full Name</Label>
                        <Input
                          id="emergency-name"
                          value={emergencyContact.name}
                          onChange={(e) => setEmergencyContact({ ...emergencyContact, name: e.target.value })}
                          placeholder="Emergency contact name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="emergency-phone">Phone Number</Label>
                        <Input
                          id="emergency-phone"
                          value={emergencyContact.phone}
                          onChange={(e) => setEmergencyContact({ ...emergencyContact, phone: e.target.value })}
                          placeholder="+92 300 1234567"
                        />
                      </div>
                      <div>
                        <Label htmlFor="emergency-relationship">Relationship</Label>
                        <Select
                          value={emergencyContact.relationship}
                          onValueChange={(value) => setEmergencyContact({ ...emergencyContact, relationship: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="spouse">Spouse</SelectItem>
                            <SelectItem value="parent">Parent</SelectItem>
                            <SelectItem value="sibling">Sibling</SelectItem>
                            <SelectItem value="friend">Friend</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStep}>
                      Back
                    </Button>
                    <Button onClick={nextStep}>Continue to Payment</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span>Payment Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label>Payment Method</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      {["credit-card", "bank-transfer", "cash"].map((method) => (
                        <div
                          key={method}
                          className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                            paymentMethod === method ? "border-primary bg-primary/5" : "border-border"
                          }`}
                          onClick={() => setPaymentMethod(method)}
                        >
                          <div className="text-center">
                            <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary" />
                            <div className="font-medium capitalize">{method.replace("-", " ")}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {paymentMethod === "credit-card" && (
                    <div className="border rounded-lg p-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <Label htmlFor="card-number">Card Number</Label>
                          <Input id="card-number" placeholder="1234 5678 9012 3456" />
                        </div>
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input id="expiry" placeholder="MM/YY" />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input id="cvv" placeholder="123" />
                        </div>
                        <div className="md:col-span-2">
                          <Label htmlFor="card-name">Cardholder Name</Label>
                          <Input id="card-name" placeholder="Name on card" />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "bank-transfer" && (
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Bank Transfer Details</h4>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>
                          <strong>Bank:</strong> SafarNama Bank
                        </p>
                        <p>
                          <strong>Account Number:</strong> 1234567890
                        </p>
                        <p>
                          <strong>IBAN:</strong> PK12SAFR0000001234567890
                        </p>
                        <p>
                          <strong>Swift Code:</strong> SAFRPKKA
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreeTerms}
                      onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the Terms & Conditions and Privacy Policy
                    </Label>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStep}>
                      Back
                    </Button>
                    <Button disabled={!paymentMethod || !agreeTerms} className="flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>Complete Booking</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Package Details */}
                <div>
                  <img
                    src={mockPackage.image || "/placeholder.svg"}
                    alt={mockPackage.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-semibold">{mockPackage.name}</h3>
                  <div className="flex items-center space-x-1 text-muted-foreground text-sm mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{mockPackage.destinations.join(", ")}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-muted-foreground text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{mockPackage.duration}</span>
                  </div>
                </div>

                <Separator />

                {/* Travel Dates */}
                {selectedDates.departure && selectedDates.return && (
                  <div>
                    <h4 className="font-medium mb-2">Travel Dates</h4>
                    <div className="text-sm text-muted-foreground">
                      <p>Departure: {new Date(selectedDates.departure).toLocaleDateString()}</p>
                      <p>Return: {new Date(selectedDates.return).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Travelers */}
                <div>
                  <h4 className="font-medium mb-2">Travelers</h4>
                  <div className="text-sm text-muted-foreground">
                    <p>
                      {travelers.length} {travelers.length === 1 ? "Traveler" : "Travelers"}
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Package Includes */}
                <div>
                  <h4 className="font-medium mb-2">Package Includes</h4>
                  <div className="space-y-1">
                    {mockPackage.includes.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div>
                  <h4 className="font-medium mb-2">Price Breakdown</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Package Price × {travelers.length}</span>
                      <span>PKR {calculateTotal().basePrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & Fees</span>
                      <span>PKR {calculateTotal().tax.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-primary">PKR {calculateTotal().total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">
                    Your booking is protected by our secure payment system
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
