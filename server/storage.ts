import { 
  type User, type InsertUser,
  type Category, type InsertCategory,
  type Collection, type InsertCollection,
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem,
  type CartItem, type InsertCartItem,
  type WishlistItem, type InsertWishlistItem,
  type Banner, type InsertBanner,
  type Store, type InsertStore
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Collections
  getCollections(): Promise<Collection[]>;
  getCollection(id: string): Promise<Collection | undefined>;
  getCollectionBySlug(slug: string): Promise<Collection | undefined>;
  createCollection(collection: InsertCollection): Promise<Collection>;
  updateCollection(id: string, collection: Partial<InsertCollection>): Promise<Collection | undefined>;
  deleteCollection(id: string): Promise<boolean>;

  // Products
  getProducts(filters?: {
    categoryId?: string;
    collectionId?: string;
    isActive?: boolean;
    isFeatured?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getProductsByCollection(collectionId: string): Promise<Product[]>;

  // Orders
  getOrders(filters?: {
    customerId?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(orderItem: InsertOrderItem): Promise<OrderItem>;

  // Cart
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;

  // Wishlist
  getWishlistItems(userId?: string, sessionId?: string): Promise<WishlistItem[]>;
  addToWishlist(wishlistItem: InsertWishlistItem): Promise<WishlistItem>;
  removeFromWishlist(id: string): Promise<boolean>;

  // Banners
  getBanners(): Promise<Banner[]>;
  getBanner(id: string): Promise<Banner | undefined>;
  createBanner(banner: InsertBanner): Promise<Banner>;
  updateBanner(id: string, banner: Partial<InsertBanner>): Promise<Banner | undefined>;
  deleteBanner(id: string): Promise<boolean>;

  // Stores
  getStores(): Promise<Store[]>;
  getStore(id: string): Promise<Store | undefined>;
  createStore(store: InsertStore): Promise<Store>;
  updateStore(id: string, store: Partial<InsertStore>): Promise<Store | undefined>;
  deleteStore(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private categories: Map<string, Category> = new Map();
  private collections: Map<string, Collection> = new Map();
  private products: Map<string, Product> = new Map();
  private orders: Map<string, Order> = new Map();
  private orderItems: Map<string, OrderItem> = new Map();
  private cartItems: Map<string, CartItem> = new Map();
  private wishlistItems: Map<string, WishlistItem> = new Map();
  private banners: Map<string, Banner> = new Map();
  private stores: Map<string, Store> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with some sample data
    this.initializeCategories();
    this.initializeCollections();
    this.initializeProducts();
    this.initializeBanners();
    this.initializeStores();
  }

  private initializeCategories() {
    const categories = [
      { name: "Earrings", slug: "earrings", description: "Beautiful earrings for every occasion", image: "/images/categories/earrings.jpg" },
      { name: "Necklaces", slug: "necklaces", description: "Elegant necklaces collection", image: "/images/categories/necklaces.jpg" },
      { name: "Bangles", slug: "bangles", description: "Traditional and modern bangles", image: "/images/categories/bangles.jpg" },
      { name: "Rings", slug: "rings", description: "Stunning finger rings", image: "/images/categories/rings.jpg" },
      { name: "Bracelets", slug: "bracelets", description: "Stylish bracelets collection", image: "/images/categories/bracelets.jpg" },
      { name: "Pendants", slug: "pendants", description: "Beautiful pendants", image: "/images/categories/pendants.jpg" }
    ];

    categories.forEach(cat => {
      const id = randomUUID();
      const category: Category = {
        id,
        ...cat,
        parentId: null,
        isActive: true
      };
      this.categories.set(id, category);
    });
  }

  private initializeCollections() {
    const collections = [
      { name: "Antique", slug: "antique", description: "Time-worn, lustrous elegance", image: "/images/collections/antique.jpg" },
      { name: "Kundan", slug: "kundan", description: "Traditional, opulent gemstone setting", image: "/images/collections/kundan.jpg" },
      { name: "Zircon", slug: "zircon", description: "Ancient gem, modern shine", image: "/images/collections/zircon.jpg" },
      { name: "Temple", slug: "temple", description: "Sacred temple jewelry designs", image: "/images/collections/temple.jpg" },
      { name: "Sterling Silver", slug: "sterling-silver", description: "92.5 pure silver jewelry", image: "/images/collections/sterling-silver.jpg" },
      { name: "Bridal", slug: "bridal", description: "Celebrate new beginnings in style", image: "/images/collections/bridal.jpg" },
      { name: "Trendy", slug: "trendy", description: "Modern and contemporary designs", image: "/images/collections/trendy.jpg" }
    ];

    collections.forEach(coll => {
      const id = randomUUID();
      const collection: Collection = {
        id,
        ...coll,
        isActive: true
      };
      this.collections.set(id, collection);
    });
  }

  private initializeProducts() {
    const categoryArray = Array.from(this.categories.values());
    const collectionArray = Array.from(this.collections.values());

    const sampleProducts = [
      {
        name: "92.5 Silver Earring 135715",
        shortDescription: "Oxidised silver earrings with traditional design",
        description: "Beautiful oxidised silver earrings crafted with traditional patterns. Perfect for ethnic and contemporary looks.",
        sku: "KE135715",
        price: "2490.00",
        comparePrice: "2990.00",
        material: "92.5 Silver",
        weight: "15.50",
        dimensions: "3cm length",
        images: ["/images/products/earring-135715-1.jpg", "/images/products/earring-135715-2.jpg"],
        stockQuantity: 25,
        tags: ["oxidised", "traditional", "silver"]
      },
      {
        name: "92.5 Silver Earring 140347",
        shortDescription: "Black oxidised silver earrings with modern styling",
        description: "Contemporary black oxidised silver earrings with sleek modern design. Perfect for everyday wear.",
        sku: "KE140347",
        price: "1240.00",
        comparePrice: "1490.00",
        material: "92.5 Silver",
        weight: "12.30",
        dimensions: "2.5cm length",
        images: ["/images/products/earring-140347-1.jpg", "/images/products/earring-140347-2.jpg"],
        stockQuantity: 30,
        tags: ["black", "oxidised", "modern"]
      },
      {
        name: "Kundan Necklace Set",
        shortDescription: "Traditional Kundan necklace with matching earrings",
        description: "Exquisite Kundan necklace set featuring traditional craftsmanship with precious stones and pearls.",
        sku: "KN164036",
        price: "8950.00",
        comparePrice: "10500.00",
        material: "Gold Plated",
        weight: "85.20",
        dimensions: "18 inches length",
        images: ["/images/products/kundan-necklace-1.jpg", "/images/products/kundan-necklace-2.jpg"],
        stockQuantity: 15,
        tags: ["kundan", "traditional", "bridal"]
      },
      {
        name: "Antique Silver Bangles",
        shortDescription: "Pair of antique design silver bangles",
        description: "Traditional antique design silver bangles with intricate patterns and oxidised finish.",
        sku: "KB172439",
        price: "3450.00",
        material: "92.5 Silver",
        weight: "45.80",
        dimensions: "2.5 inches diameter",
        images: ["/images/products/antique-bangles-1.jpg", "/images/products/antique-bangles-2.jpg"],
        stockQuantity: 20,
        tags: ["antique", "silver", "traditional"]
      },
      {
        name: "Zircon Ring Collection",
        shortDescription: "Sparkling zircon rings with brilliant cut stones",
        description: "Beautiful zircon rings featuring brilliant cut stones with exceptional clarity and sparkle.",
        sku: "KR169709",
        price: "1890.00",
        material: "92.5 Silver",
        weight: "8.50",
        dimensions: "Size adjustable",
        images: ["/images/products/zircon-ring-1.jpg", "/images/products/zircon-ring-2.jpg"],
        stockQuantity: 35,
        tags: ["zircon", "ring", "sparkle"]
      }
    ];

    sampleProducts.forEach((prod, index) => {
      const id = randomUUID();
      const categoryId = categoryArray[index % categoryArray.length].id;
      const collectionId = collectionArray[index % collectionArray.length].id;
      
      const product: Product = {
        id,
        slug: prod.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        categoryId,
        collectionId,
        isActive: true,
        isFeatured: index < 3,
        createdAt: new Date(),
        ...prod
      };
      this.products.set(id, product);
    });
  }

  private initializeBanners() {
    const banners = [
      {
        title: "Varamahalakshmi Jewellery",
        subtitle: "Celebrate with divine elegance",
        image: "/images/banners/varamahalakshmi.jpg",
        link: "/collections/varamahalakshmi",
        order: 1
      },
      {
        title: "Friendship Day Collection",
        subtitle: "Celebrate friendship with special bracelets",
        image: "/images/banners/friendship-day.jpg",
        link: "/collections/friendship-day",
        order: 2
      },
      {
        title: "Rakshabandhan Collection",
        subtitle: "Traditional jewelry for the auspicious occasion",
        image: "/images/banners/rakshabandhan.jpg",
        link: "/collections/rakshabandhan",
        order: 3
      }
    ];

    banners.forEach(banner => {
      const id = randomUUID();
      const bannerObj: Banner = {
        id,
        ...banner,
        isActive: true
      };
      this.banners.set(id, bannerObj);
    });
  }

  private initializeStores() {
    const stores = [
      {
        name: "Kushal's - Bangalore Main",
        address: "123 Commercial Street",
        city: "Bangalore",
        state: "Karnataka",
        zipCode: "560001",
        phone: "+91 80 2555 1234",
        email: "bangalore@kushals.com",
        hours: {
          "Monday": "10:00 AM - 9:00 PM",
          "Tuesday": "10:00 AM - 9:00 PM",
          "Wednesday": "10:00 AM - 9:00 PM",
          "Thursday": "10:00 AM - 9:00 PM",
          "Friday": "10:00 AM - 9:00 PM",
          "Saturday": "10:00 AM - 9:00 PM",
          "Sunday": "11:00 AM - 8:00 PM"
        }
      }
    ];

    stores.forEach(store => {
      const id = randomUUID();
      const storeObj: Store = {
        id,
        ...store,
        isActive: true
      };
      this.stores.set(id, storeObj);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updateData: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updateData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values()).filter(cat => cat.isActive);
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updateData: Partial<InsertCategory>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;
    
    const updatedCategory = { ...category, ...updateData };
    this.categories.set(id, updatedCategory);
    return updatedCategory;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Collection methods
  async getCollections(): Promise<Collection[]> {
    return Array.from(this.collections.values()).filter(coll => coll.isActive);
  }

  async getCollection(id: string): Promise<Collection | undefined> {
    return this.collections.get(id);
  }

  async getCollectionBySlug(slug: string): Promise<Collection | undefined> {
    return Array.from(this.collections.values()).find(coll => coll.slug === slug);
  }

  async createCollection(insertCollection: InsertCollection): Promise<Collection> {
    const id = randomUUID();
    const collection: Collection = { ...insertCollection, id };
    this.collections.set(id, collection);
    return collection;
  }

  async updateCollection(id: string, updateData: Partial<InsertCollection>): Promise<Collection | undefined> {
    const collection = this.collections.get(id);
    if (!collection) return undefined;
    
    const updatedCollection = { ...collection, ...updateData };
    this.collections.set(id, updatedCollection);
    return updatedCollection;
  }

  async deleteCollection(id: string): Promise<boolean> {
    return this.collections.delete(id);
  }

  // Product methods
  async getProducts(filters?: {
    categoryId?: string;
    collectionId?: string;
    isActive?: boolean;
    isFeatured?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (filters) {
      if (filters.categoryId) {
        products = products.filter(p => p.categoryId === filters.categoryId);
      }
      if (filters.collectionId) {
        products = products.filter(p => p.collectionId === filters.collectionId);
      }
      if (filters.isActive !== undefined) {
        products = products.filter(p => p.isActive === filters.isActive);
      }
      if (filters.isFeatured !== undefined) {
        products = products.filter(p => p.isFeatured === filters.isFeatured);
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(search) ||
          p.description?.toLowerCase().includes(search) ||
          p.tags.some(tag => tag.toLowerCase().includes(search))
        );
      }
      if (filters.offset) {
        products = products.slice(filters.offset);
      }
      if (filters.limit) {
        products = products.slice(0, filters.limit);
      }
    }
    
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(prod => prod.slug === slug);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date()
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, ...updateData };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.categoryId === categoryId && p.isActive);
  }

  async getProductsByCollection(collectionId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.collectionId === collectionId && p.isActive);
  }

  // Order methods
  async getOrders(filters?: {
    customerId?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<Order[]> {
    let orders = Array.from(this.orders.values());
    
    if (filters) {
      if (filters.customerId) {
        orders = orders.filter(o => o.customerId === filters.customerId);
      }
      if (filters.status) {
        orders = orders.filter(o => o.status === filters.status);
      }
      if (filters.offset) {
        orders = orders.slice(filters.offset);
      }
      if (filters.limit) {
        orders = orders.slice(0, filters.limit);
      }
    }
    
    return orders.sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find(order => order.orderNumber === orderNumber);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, updateData: Partial<InsertOrder>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updatedOrder = { ...order, ...updateData };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
  }

  async createOrderItem(insertOrderItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const orderItem: OrderItem = { ...insertOrderItem, id };
    this.orderItems.set(id, orderItem);
    return orderItem;
  }

  // Cart methods
  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id, 
      createdAt: new Date()
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const cartItem = this.cartItems.get(id);
    if (!cartItem) return undefined;
    
    const updatedCartItem = { ...cartItem, quantity };
    this.cartItems.set(id, updatedCartItem);
    return updatedCartItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const itemsToRemove = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.sessionId === sessionId)
      .map(([id, _]) => id);
    
    itemsToRemove.forEach(id => this.cartItems.delete(id));
    return true;
  }

  // Wishlist methods
  async getWishlistItems(userId?: string, sessionId?: string): Promise<WishlistItem[]> {
    return Array.from(this.wishlistItems.values()).filter(item => 
      (userId && item.userId === userId) || (sessionId && item.sessionId === sessionId)
    );
  }

  async addToWishlist(insertWishlistItem: InsertWishlistItem): Promise<WishlistItem> {
    const id = randomUUID();
    const wishlistItem: WishlistItem = { 
      ...insertWishlistItem, 
      id, 
      createdAt: new Date()
    };
    this.wishlistItems.set(id, wishlistItem);
    return wishlistItem;
  }

  async removeFromWishlist(id: string): Promise<boolean> {
    return this.wishlistItems.delete(id);
  }

  // Banner methods
  async getBanners(): Promise<Banner[]> {
    return Array.from(this.banners.values())
      .filter(banner => banner.isActive)
      .sort((a, b) => a.order - b.order);
  }

  async getBanner(id: string): Promise<Banner | undefined> {
    return this.banners.get(id);
  }

  async createBanner(insertBanner: InsertBanner): Promise<Banner> {
    const id = randomUUID();
    const banner: Banner = { ...insertBanner, id };
    this.banners.set(id, banner);
    return banner;
  }

  async updateBanner(id: string, updateData: Partial<InsertBanner>): Promise<Banner | undefined> {
    const banner = this.banners.get(id);
    if (!banner) return undefined;
    
    const updatedBanner = { ...banner, ...updateData };
    this.banners.set(id, updatedBanner);
    return updatedBanner;
  }

  async deleteBanner(id: string): Promise<boolean> {
    return this.banners.delete(id);
  }

  // Store methods
  async getStores(): Promise<Store[]> {
    return Array.from(this.stores.values()).filter(store => store.isActive);
  }

  async getStore(id: string): Promise<Store | undefined> {
    return this.stores.get(id);
  }

  async createStore(insertStore: InsertStore): Promise<Store> {
    const id = randomUUID();
    const store: Store = { ...insertStore, id };
    this.stores.set(id, store);
    return store;
  }

  async updateStore(id: string, updateData: Partial<InsertStore>): Promise<Store | undefined> {
    const store = this.stores.get(id);
    if (!store) return undefined;
    
    const updatedStore = { ...store, ...updateData };
    this.stores.set(id, updatedStore);
    return updatedStore;
  }

  async deleteStore(id: string): Promise<boolean> {
    return this.stores.delete(id);
  }
}

export const storage = new MemStorage();
