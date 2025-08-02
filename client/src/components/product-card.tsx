import { Link } from "wouter";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { type Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToWishlist?: (productId: string) => void;
  onQuickBuy?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToWishlist, onQuickBuy }: ProductCardProps) {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsInWishlist(!isInWishlist);
    onAddToWishlist?.(product.id);
  };

  const handleQuickBuy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickBuy?.(product.id);
  };

  const discount = product.comparePrice 
    ? Math.round(((parseFloat(product.comparePrice) - parseFloat(product.price)) / parseFloat(product.comparePrice)) * 100)
    : 0;

  return (
    <Card className="product-card group overflow-hidden">
      <Link href={`/products/${product.slug}`}>
        <div className="relative">
          <img
            src={imageError ? "/api/placeholder/300/300" : (product.images[0] || "/api/placeholder/300/300")}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
          
          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 w-8 h-8 bg-white/80 hover:bg-white rounded-full shadow-md"
            onClick={handleWishlistClick}
          >
            <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
          </Button>

          {/* Material Badge */}
          {product.material && (
            <Badge 
              className={`absolute top-3 left-3 text-xs ${
                product.material.includes('92.5') 
                  ? 'bg-kushal-silver text-gray-900' 
                  : 'bg-kushal-gold text-white'
              }`}
            >
              {product.material}
            </Badge>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <Badge className="absolute bottom-3 left-3 bg-red-500 text-white text-xs">
              -{discount}%
            </Badge>
          )}

          {/* Quick Buy Overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button
              className="bg-kushal-gold hover:bg-yellow-600 text-white"
              onClick={handleQuickBuy}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Quick Buy
            </Button>
          </div>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 hover:text-kushal-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-lg font-bold text-gray-900">₹ {parseFloat(product.price).toLocaleString()}</span>
          {product.comparePrice && (
            <span className="text-sm text-gray-500 line-through">
              ₹ {parseFloat(product.comparePrice).toLocaleString()}
            </span>
          )}
        </div>

        {product.shortDescription && (
          <p className="text-xs text-gray-600 mb-3 line-clamp-2">
            {product.shortDescription}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {product.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          
          {product.stockQuantity < 5 && product.stockQuantity > 0 && (
            <Badge variant="destructive" className="text-xs">
              Only {product.stockQuantity} left
            </Badge>
          )}
          
          {product.stockQuantity === 0 && (
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
