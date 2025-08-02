import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingBag, User, MapPin, RotateCcw, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/lib/cart";

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const { data: collections = [] } = useQuery({
    queryKey: ["/api/collections"],
  });

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-kushal-gold to-yellow-500 text-white text-center py-2 text-sm">
        <div className="container mx-auto px-4">
          <span className="font-medium">Free Shipping Anywhere in India for orders above Rs 499</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* Top Header */}
          <div className="flex justify-between items-center py-2 text-sm border-b">
            <div className="flex items-center space-x-6">
              <Link href="/stores" className="flex items-center text-gray-600 hover:text-kushal-gold transition-colors">
                <MapPin className="w-4 h-4 mr-2" />
                Locate Stores
              </Link>
              <a href="#" className="flex items-center text-gray-600 hover:text-kushal-gold transition-colors">
                <RotateCcw className="w-4 h-4 mr-2" />
                Returns Center
              </a>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <span className="font-semibold text-kushal-gold">100 Stores</span>
              <span>In India</span>
            </div>
          </div>

          {/* Main Header */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-kushal-gold">Kushal's</h1>
              <span className="text-xs text-gray-500 ml-2">RETAIL PVT LTD.</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <Link href="/occasions" className="text-gray-800 hover:text-kushal-gold font-medium transition-colors">
                  Occasions
                </Link>
              </div>
              <div className="relative group">
                <span className="text-gray-800 hover:text-kushal-gold font-medium cursor-pointer transition-colors">
                  Design
                </span>
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px]">
                  {collections.slice(0, 6).map((collection) => (
                    <Link
                      key={collection.id}
                      href={`/collections/${collection.slug}`}
                      className="block py-2 px-3 text-gray-700 hover:text-kushal-gold hover:bg-gray-50 rounded transition-colors"
                    >
                      {collection.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <Link href="/products" className="text-gray-800 hover:text-kushal-gold font-medium transition-colors">
                  Products
                </Link>
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px]">
                  {categories.slice(0, 6).map((category) => (
                    <Link
                      key={category.id}
                      href={`/products?category=${category.slug}`}
                      className="block py-2 px-3 text-gray-700 hover:text-kushal-gold hover:bg-gray-50 rounded transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/for-you" className="text-gray-800 hover:text-kushal-gold font-medium transition-colors">
                For You
              </Link>
            </nav>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-kushal-gold"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-kushal-gold"
                asChild
              >
                <Link href="/wishlist">
                  <Heart className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-kushal-gold"
                asChild
              >
                <Link href="/account">
                  <User className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-kushal-gold relative"
                asChild
              >
                <Link href="/cart">
                  <ShoppingBag className="w-5 h-5" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs bg-kushal-gold">
                      {cartCount}
                    </Badge>
                  )}
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-gray-600 hover:text-kushal-gold"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="pb-4">
              <div className="relative max-w-md mx-auto">
                <Input
                  type="search"
                  placeholder="Search for jewelry..."
                  className="pl-10 pr-4"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4">
              <nav className="space-y-4">
                <Link 
                  href="/occasions" 
                  className="block text-gray-800 hover:text-kushal-gold font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Occasions
                </Link>
                <div>
                  <span className="block text-gray-800 font-medium mb-2">Design</span>
                  <div className="ml-4 space-y-2">
                    {collections.slice(0, 6).map((collection) => (
                      <Link
                        key={collection.id}
                        href={`/collections/${collection.slug}`}
                        className="block text-gray-600 hover:text-kushal-gold transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {collection.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <Link 
                    href="/products" 
                    className="block text-gray-800 font-medium mb-2 hover:text-kushal-gold transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Products
                  </Link>
                  <div className="ml-4 space-y-2">
                    {categories.slice(0, 6).map((category) => (
                      <Link
                        key={category.id}
                        href={`/products?category=${category.slug}`}
                        className="block text-gray-600 hover:text-kushal-gold transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link 
                  href="/for-you" 
                  className="block text-gray-800 hover:text-kushal-gold font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  For You
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
