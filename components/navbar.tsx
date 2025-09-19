"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-foreground">SafarNama Travels</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/destinations" className="text-foreground hover:text-primary transition-colors">
              Destinations
            </Link>
            <Link href="/packages" className="text-foreground hover:text-primary transition-colors">
              Packages
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/blog" className="text-foreground hover:text-primary transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Contact Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm" className="flex items-center space-x-2 bg-transparent">
              <Phone className="w-4 h-4" />
              <span>+92 300 1234567</span>
            </Button>
            <Button className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>Book Now</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card rounded-lg mt-2">
              <Link href="/" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link
                href="/destinations"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
              >
                Destinations
              </Link>
              <Link href="/packages" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Packages
              </Link>
              <Link href="/about" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/blog" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="block px-3 py-2 text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <div className="flex flex-col space-y-2 px-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center justify-center space-x-2 bg-transparent"
                >
                  <Phone className="w-4 h-4" />
                  <span>+92 300 1234567</span>
                </Button>
                <Button className="flex items-center justify-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Book Now</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
