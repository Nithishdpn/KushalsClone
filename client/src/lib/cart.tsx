import React, { useState, useEffect, createContext, useContext } from "react";
import { useToast } from "@/hooks/use-toast";
import { type Product } from "../../../shared/schema";

interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  sessionId: string;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  // Generate or get session ID
  const getSessionId = () => {
    let sessionId = localStorage.getItem("kushals_session_id");
    if (!sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem("kushals_session_id", sessionId);
    }
    return sessionId;
  };

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("kushals_cart");
    const savedProducts = localStorage.getItem("kushals_cart_products");
    
    if (savedCart && savedProducts) {
      try {
        setCartItems(JSON.parse(savedCart));
        setProducts(JSON.parse(savedProducts));
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
        localStorage.removeItem("kushals_cart");
        localStorage.removeItem("kushals_cart_products");
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("kushals_cart", JSON.stringify(cartItems));
    localStorage.setItem("kushals_cart_products", JSON.stringify(products));
  }, [cartItems, products]);

  // Fetch product details if not already cached
  const getProductDetails = async (productId: string): Promise<Product | null> => {
    // Check if product is already cached
    const cachedProduct = products.find(p => p.id === productId);
    if (cachedProduct) {
      return cachedProduct;
    }

    try {
      const response = await fetch(`/api/products/${productId}`);
      if (!response.ok) {
        throw new Error("Product not found");
      }
      const product = await response.json();
      
      // Cache the product
      setProducts(prev => [...prev, product]);
      
      return product;
    } catch (error) {
      console.error("Error fetching product:", error);
      return null;
    }
  };

  const addToCart = async (productId: string, quantity: number = 1) => {
    const product = await getProductDetails(productId);
    if (!product) {
      toast({
        title: "Error",
        description: "Product not found.",
        variant: "destructive",
      });
      return;
    }

    if (product.stockQuantity === 0) {
      toast({
        title: "Out of Stock",
        description: "This product is currently out of stock.",
        variant: "destructive",
      });
      return;
    }

    const sessionId = getSessionId();
    const existingItem = cartItems.find(item => item.productId === productId);

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.stockQuantity) {
        toast({
          title: "Insufficient Stock",
          description: `Only ${product.stockQuantity} items available.`,
          variant: "destructive",
        });
        return;
      }
      updateQuantity(existingItem.id, newQuantity);
    } else {
      const newItem: CartItem = {
        id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        productId,
        product,
        quantity,
        sessionId,
      };
      setCartItems(prev => [...prev, newItem]);
    }

    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          // Check stock availability
          if (quantity > item.product.stockQuantity) {
            toast({
              title: "Insufficient Stock",
              description: `Only ${item.product.stockQuantity} items available.`,
              variant: "destructive",
            });
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    toast({
      title: "Removed from Cart",
      description: "Item has been removed from your cart.",
    });
  };

  const clearCart = () => {
    setCartItems([]);
    toast({
      title: "Cart Cleared",
      description: "All items have been removed from your cart.",
    });
  };

  const isInCart = (productId: string) => {
    return cartItems.some(item => item.productId === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = cartItems.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + parseFloat(item.product.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

// Hook for cart operations without full context
export function useCartOperations() {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  
  return {
    addToCart,
    isInCart,
    getItemQuantity,
  };
}