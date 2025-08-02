import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-kushal-gold">Kushal's</h3>
            <p className="text-gray-300 mb-4">
              India's largest fashion & silver jewelry brand with over 20 lakh+ satisfied customers.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Facebook className="w-5 h-5 text-kushal-gold hover:text-yellow-300" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Instagram className="w-5 h-5 text-kushal-gold hover:text-yellow-300" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Twitter className="w-5 h-5 text-kushal-gold hover:text-yellow-300" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                <Youtube className="w-5 h-5 text-kushal-gold hover:text-yellow-300" />
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-kushal-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/stores" className="hover:text-kushal-gold transition-colors">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-kushal-gold transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/care-instructions" className="hover:text-kushal-gold transition-colors">
                  Care Instructions
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/contact" className="hover:text-kushal-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-kushal-gold transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-kushal-gold transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-kushal-gold transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to get updates on new collections and offers.
            </p>
            <div className="flex">
              <Input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-r-none bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
              />
              <Button className="rounded-l-none bg-kushal-gold hover:bg-yellow-600 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Kushal's Retail Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
