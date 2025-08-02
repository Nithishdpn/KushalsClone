# Overview

This is a full-stack e-commerce application for Kushal's jewelry brand, built with React, TypeScript, Express, and PostgreSQL. The application features a customer-facing storefront and an admin management panel for managing products, orders, customers, and store operations.

The system supports jewelry-specific features like material types (92.5 Silver, Gold Plated), weight specifications, and dimensions. It includes essential e-commerce functionality such as product catalogs, shopping cart, wishlist, checkout process, and order management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development tooling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management with local state for cart/wishlist
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom Kushal's brand colors (gold theme)
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful APIs with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with Vite middleware integration

## Data Storage
- **Primary Database**: PostgreSQL via Neon Database serverless
- **ORM**: Drizzle with schema-first approach
- **Migrations**: Drizzle Kit for database schema management
- **Session Storage**: PostgreSQL with connect-pg-simple for admin sessions
- **Client Storage**: LocalStorage for cart, wishlist, and session management

## Authentication & Authorization
- **Admin Authentication**: Session-based authentication with role verification
- **Customer Sessions**: Guest sessions with localStorage-based cart/wishlist
- **Role Management**: Role-based access control (admin vs customer)
- **Password Security**: Basic password validation (production would use bcrypt)

## Key Design Patterns
- **Separation of Concerns**: Clear separation between client, server, and shared code
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Component Composition**: Reusable UI components with consistent design system
- **Custom Hooks**: Encapsulated business logic (useCart, useAuth, etc.)
- **Context Providers**: Global state management for auth and cart functionality

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management

## UI and Styling
- **Radix UI**: Accessible, unstyled component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library based on Radix UI

## Development Tools
- **Vite**: Build tool and development server with HMR
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **ESBuild**: Fast bundling for production builds

## State Management
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema definition

## Specialized Libraries
- **date-fns**: Date manipulation and formatting utilities
- **class-variance-authority**: Type-safe variant-based styling
- **cmdk**: Command palette and search functionality
- **embla-carousel**: Touch-friendly carousel components

## Development Environment
- **Replit Integration**: Runtime error overlays and development banner
- **TSX**: TypeScript execution for development server
- **Hot Module Replacement**: Fast development feedback loop