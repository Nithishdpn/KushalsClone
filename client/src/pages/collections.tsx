import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import { type Product, type Collection } from "@shared/schema";

export default function Collections() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();

  const { data: collection, isLoading: collectionLoading } = useQuery<Collection>({
    queryKey: ["/api/collections", slug],
    enabled: !!slug,
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", { collectionId: collection?.id }],
    enabled: !!collection?.id,
  });

  const handleAddToWishlist = (productId: string) => {
    // TODO: Implement wishlist functionality
    console.log("Add to wishlist:", productId);
  };

  const handleQuickBuy = (productId: string) => {
    // TODO: Implement quick buy functionality
    console.log("Quick buy:", productId);
  };

  if (collectionLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-64 mb-4" />
          <Skeleton className="h-4 w-96 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-6 w-24" />
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Collection Not Found</h1>
            <p className="text-gray-600 mb-8">The collection you're looking for doesn't exist.</p>
            <Button onClick={() => setLocation("/")}>
              Back to Home
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Collection Hero */}
      <section className="relative py-16 lg:py-24">
        <div className="absolute inset-0">
          <img
            src={collection.image || '/api/placeholder/1920/600'}
            alt={collection.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">{collection.name}</h1>
          {collection.description && (
            <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto">
              {collection.description}
            </p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <button onClick={() => setLocation("/")} className="hover:text-kushal-gold">
            Home
          </button>
          <span>/</span>
          <span className="text-gray-900">{collection.name} Collection</span>
        </nav>

        {/* Collection Info */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {collection.name} Collection
              </h2>
              <p className="text-gray-600">
                {productsLoading ? "Loading..." : `${products.length} products`}
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex">
              <Filter className="w-4 h-4 mr-2" />
              Filter & Sort
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        {productsLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-6 w-24" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToWishlist={handleAddToWishlist}
                onQuickBuy={handleQuickBuy}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              No Products Found
            </h3>
            <p className="text-gray-600 mb-8">
              This collection doesn't have any products yet.
            </p>
            <Button onClick={() => setLocation("/products")} variant="outline">
              Browse All Products
            </Button>
          </div>
        )}

        {/* Load More Button */}
        {products.length > 0 && products.length >= 12 && (
          <div className="text-center mt-12">
            <Button variant="outline" className="px-8">
              Load More Products
            </Button>
          </div>
        )}

        {/* Collection Features */}
        <section className="mt-16 py-12 bg-gray-50 rounded-2xl">
          <div className="text-center max-w-3xl mx-auto px-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Choose {collection.name}?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-kushal-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Premium Quality</h4>
                <p className="text-sm text-gray-600">
                  Crafted with the finest materials and attention to detail
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-kushal-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Authentic Design</h4>
                <p className="text-sm text-gray-600">
                  Traditional craftsmanship meets contemporary style
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-kushal-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Certified Quality</h4>
                <p className="text-sm text-gray-600">
                  BIS hallmarked silver with guaranteed purity
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
