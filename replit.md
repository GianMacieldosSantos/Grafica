# Gráfica Bento - E-commerce Platform

## Overview

Gráfica Bento is a Brazilian e-commerce platform for a printing business specializing in business cards, flyers, folders, and paper bags. The application provides a modern, professional online storefront with product browsing, shopping cart functionality, and contact forms for quote requests. Built as a full-stack TypeScript application, it emphasizes trust, professionalism, and vibrant creative aesthetics aligned with Brazilian e-commerce standards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: React Context API for cart state, TanStack Query for server state
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system based on "new-york" theme
- **Build Tool**: Vite

**Design System:**
- Typography: Poppins (headings) and Inter (body text) from Google Fonts
- Color Palette: Primary blue (#086DA8) for trust/professionalism, vibrant orange for CTAs and accents, neutral grays
- Layout: Responsive grid system (mobile-first) with standardized spacing primitives
- Component approach: Reference-based design inspired by Shopify stores and Vistaprint

**Key Architectural Decisions:**
- **Component-based architecture**: Reusable UI components in `client/src/components/` with examples folder for documentation
- **Lazy loading**: Route-based code splitting for Shop, ProductDetail, Contact, and NotFound pages to improve initial load performance
- **Context-based cart**: `CartContext` provides global shopping cart state without external state management libraries
- **Custom hooks**: `useProducts`, `useProduct`, `useProductsByCategory`, `useSearchProducts` abstract data fetching logic

**Pros**: Simple architecture, minimal dependencies, good developer experience with TypeScript and Vite
**Cons**: Context API may not scale well for very complex state; in-memory storage means cart resets on page refresh

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express.js
- **Database ORM**: Drizzle ORM (configured for PostgreSQL via Neon serverless)
- **Build**: esbuild for production bundling
- **Session Storage**: connect-pg-simple (PostgreSQL session store)

**API Design:**
- RESTful endpoints under `/api` prefix
- Product endpoints: `/api/products`, `/api/products/:id`, `/api/products/category/:category`, `/api/products/search`
- Order endpoint: `/api/orders` (POST)
- Contact endpoint: `/api/contact` (POST)

**Storage Layer:**
- **Interface-based design**: `IStorage` interface abstracts storage implementation
- **Current implementation**: `MemStorage` - in-memory storage with initialized product data
- **Planned**: Database-backed storage using Drizzle ORM (schema defined in `shared/schema.ts`)

**Key Architectural Decisions:**
- **Monorepo structure**: Shared TypeScript types and schemas in `shared/` folder consumed by both client and server
- **Development setup**: Vite middleware mode for seamless HMR during development
- **Middleware logging**: Request/response logging for API routes with response truncation
- **Raw body parsing**: Special handling for webhook verification (Stripe integration preparation)

**Rationale**: The interface-based storage allows switching from in-memory to database without changing route handlers. Express middleware approach keeps concerns separated.

**Pros**: Type safety across full stack, easy local development, prepared for Stripe integration
**Cons**: Current in-memory storage not production-ready; requires database migration to persist data

### Database Schema

**Tables (PostgreSQL via Drizzle ORM):**

1. **products**
   - id (UUID, primary key)
   - name, description (text)
   - price (decimal 10,2)
   - category (text)
   - image (text - path reference)
   - sizes (text array)
   - finishes (text array)

2. **orders**
   - id (UUID, primary key)
   - customerName, customerEmail, customerPhone (text)
   - items (JSONB - cart items array)
   - total (decimal 10,2)
   - stripePaymentId (text, nullable)
   - status (text, default 'pending')
   - createdAt (timestamp)

3. **contact_messages**
   - id (UUID, primary key)
   - name, email, phone, message (text)
   - createdAt (timestamp)

**Design Decisions:**
- UUID primary keys for security (non-sequential IDs)
- JSONB for flexible order items storage
- Array types for product variants (sizes, finishes)
- Timestamps for audit trails

**Migration Strategy**: Drizzle Kit configured with `db:push` script for schema synchronization

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Headless component primitives (accordion, dialog, dropdown, popover, select, etc.) for accessibility-compliant UI
- **shadcn/ui**: Pre-styled component library built on Radix UI, customized via `components.json`
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icons (specifically WhatsApp icon)

### Data Fetching & Forms
- **TanStack Query (React Query)**: Server state management with caching, automatic refetching, and optimistic updates
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation (with `@hookform/resolvers` for form integration)
- **Drizzle Zod**: Auto-generate Zod schemas from Drizzle ORM schemas

### Database & Storage
- **@neondatabase/serverless**: PostgreSQL database connection via Neon (serverless Postgres provider)
- **Drizzle ORM**: Type-safe SQL query builder and schema manager
- **connect-pg-simple**: PostgreSQL-backed session storage for Express sessions

### Payment Processing (Prepared)
- **@stripe/stripe-js**: Stripe.js for client-side payment handling
- **@stripe/react-stripe-js**: React components for Stripe Elements
- **Note**: Backend Stripe SDK not yet integrated; webhook handling structure in place

### Styling & Build Tools
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **PostCSS**: CSS processing with Autoprefixer
- **class-variance-authority**: Type-safe variant styling utility
- **clsx & tailwind-merge**: Conditional className utilities

### Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Fast JavaScript bundler for backend production builds
- **tsx**: TypeScript execution for development server
- **Replit plugins**: Runtime error modal, cartographer, dev banner (conditionally loaded in non-production)

### Routing & Date Handling
- **Wouter**: Minimalist client-side router (~1KB alternative to React Router)
- **date-fns**: Modern date utility library

### Key Integration Notes
- **Asset management**: Static assets served from `attached_assets/` with Vite alias `@assets`
- **Font loading**: Google Fonts (Poppins, Inter) preconnected and loaded in `index.html`
- **Environment variables**: `DATABASE_URL` required for database connection
- **Session storage**: PostgreSQL session table (requires `connect-pg-simple` schema)