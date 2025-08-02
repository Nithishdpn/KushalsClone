import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Users, Tag, RotateCcw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import { type Product, type Collection, type Category, type Banner } from "@shared/schema";

export default function Home() {
  const { data: banners = [] } = useQuery<Banner[]>({
    queryKey: ["/api/banners"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: collections = [] } = useQuery<Collection[]>({
    queryKey: ["/api/collections"],
  });

  const { data: featuredProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products", { featured: true, limit: 6 }],
  });

  const handleAddToWishlist = (productId: string) => {
    // TODO: Implement wishlist functionality
    console.log("Add to wishlist:", productId);
  };

  const handleQuickBuy = (productId: string) => {
    // TODO: Implement quick buy functionality
    console.log("Quick buy:", productId);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banners */}
      {banners.length > 0 && (
        <section className="relative">
          <div className="relative h-96 lg:h-[500px] overflow-hidden">
            {banners.slice(0, 1).map((banner) => (
              <div
                key={banner.id}
                className="relative h-full bg-cover bg-center hero-banner"
                style={{
                  backgroundImage: `url(${banner.image || '/api/placeholder/1920/500'})`
                }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="absolute inset-0 flex items-center justify-center text-center text-white">
                  <div className="max-w-2xl px-4">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-4">{banner.title}</h2>
                    {banner.subtitle && (
                      <p className="text-lg lg:text-xl mb-6 opacity-90">{banner.subtitle}</p>
                    )}
                    {banner.link && (
                      <Button
                        className="bg-kushal-gold hover:bg-yellow-600 text-white px-8 py-3 text-lg font-semibold"
                        asChild
                      >
                        <Link href={banner.link}>
                          Explore Collection
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-kushal-gold rounded-full flex items-center justify-center mb-4">
                <Users className="text-white text-2xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">20 Lakh+</h3>
              <p className="text-gray-600 font-medium">Happy Customers</p>
              <p className="text-sm text-gray-500 mt-2">
                We're India's largest fashion & silver jewelry brand
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-kushal-silver rounded-full flex items-center justify-center mb-4">
                <Tag className="text-white text-2xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">BIS Hallmark</h3>
              <p className="text-gray-600 font-medium">Certified</p>
              <p className="text-sm text-gray-500 mt-2">
                Trust in the purity of our 92.5 Silver
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <RotateCcw className="text-white text-2xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">15 Day Free</h3>
              <p className="text-gray-600 font-medium">Returns</p>
              <p className="text-sm text-gray-500 mt-2">
                Shop confidently with our hassle-free return policy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.slice(0, 4).map((collection) => (
              <Link key={collection.id} href={`/collections/${collection.slug}`}>
                <div className="collection-card relative rounded-2xl overflow-hidden group cursor-pointer">
                  <img
                    src={collection.image || '/api/placeholder/400/500'}
                    alt={collection.name}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{collection.name}</h3>
                    {collection.description && (
                      <p className="text-sm opacity-90 mb-3">{collection.description}</p>
                    )}
                    <span className="text-kushal-gold font-semibold hover:text-yellow-300 inline-flex items-center">
                      Explore <ArrowRight className="ml-1 w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Top Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.slice(0, 4).map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <div className="text-center group cursor-pointer">
                  <div className="relative overflow-hidden rounded-2xl mb-4">
                    <img
                      src={category.image || '/api/placeholder/300/300'}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-kushal-gold transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <Button variant="outline" asChild>
                <Link href="/products">
                  View All <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToWishlist={handleAddToWishlist}
                  onQuickBuy={handleQuickBuy}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Design Collections Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Explore by Design</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.slice(0, 3).map((collection) => (
              <Card key={collection.id} className="overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={collection.image || '/api/placeholder/400/300'}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{collection.name}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  {collection.description && (
                    <p className="text-gray-600 mb-4">{collection.description}</p>
                  )}
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/collections/${collection.slug}`}>
                      Explore Collection
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-kushal-gold to-yellow-500 rounded-3xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Download Our App</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Experience the complete Kushal's collection on your mobile. Shop with ease, track orders, and get exclusive app-only offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="secondary" className="bg-white text-gray-900 hover:bg-gray-100">
                Download on App Store
              </Button>
              <Button variant="secondary" className="bg-white text-gray-900 hover:bg-gray-100">
                Get it on Google Play
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
