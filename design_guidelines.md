# Design Guidelines: Gráfica Bento

## Design Approach
**Reference-Based Approach** drawing from modern e-commerce and service platforms:
- Primary inspiration: Shopify stores for product showcase and cart functionality
- Secondary: Vistaprint for print service presentation
- Tertiary: Modern Brazilian e-commerce aesthetics (clean, vibrant, trust-focused)

**Design Principles:**
- Professionalism through clean layouts and structured information
- Trust-building through transparent pricing and clear product details
- Vibrancy that reflects the creative nature of printing services
- Simplicity in navigation to reduce friction in purchasing journey

## Color Strategy
**Primary Palette:**
- Primary Blue: Professional, trustworthy base color for headers, primary CTAs
- Vibrant Orange: Energy and creativity for accents, secondary CTAs, highlights
- Neutral Gray: Text hierarchy and backgrounds
- White: Clean canvas, card backgrounds, breathing room

**Usage:**
- Blue for navigation, primary buttons, trust elements
- Orange for CTAs like "Adicionar ao Carrinho", "Peça seu Orçamento", accent icons
- Maintain 60-30-10 rule: 60% neutral/white, 30% blue, 10% orange

## Typography
**Font Families (Google Fonts):**
- Headings: Poppins (600, 700) - Modern, geometric, professional
- Body: Inter (400, 500) - Highly legible, web-optimized
- Accent/Numbers: Poppins (500) for prices and metrics

**Hierarchy:**
- H1 (Hero): text-5xl md:text-6xl lg:text-7xl, font-bold
- H2 (Section Titles): text-3xl md:text-4xl lg:text-5xl, font-semibold
- H3 (Card/Product Titles): text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg
- Small/Captions: text-sm

## Layout System
**Spacing Primitives:**
Core Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24**
- Component padding: p-4 to p-8
- Section vertical spacing: py-16 md:py-24 lg:py-32
- Grid gaps: gap-6 to gap-8
- Container max-widths: max-w-7xl for full sections, max-w-4xl for forms

**Grid Systems:**
- Service cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Product grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Product detail page: Two-column split (image gallery + details) on desktop

## Component Library

### Header (Fixed)
- Sticky navigation with backdrop blur effect (backdrop-blur-md)
- Logo left, navigation center/right, cart icon with badge right-most
- Height: h-20, shadow on scroll
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- Full-width banner with large background image (printing press, colorful prints)
- Height: min-h-[600px] md:min-h-[700px]
- Overlay gradient for text readability
- Centered content with H1 "Imprimindo Confiança" and prominent CTA button with blurred background

### Service Cards
- White cards with subtle shadow and hover lift effect
- Product image at top (aspect-ratio-4/3)
- Icon, title, brief description, "Saiba Mais" link
- Rounded corners: rounded-xl

### Product Cards (Shop)
- Clean white cards with product image
- Price prominently displayed in orange
- Quick "Adicionar ao Carrinho" button
- Hover effect: subtle scale and shadow increase

### Product Detail Page
- Left: Large image gallery with thumbnails below
- Right: Product name (H1), price, description, options (size/finish dropdowns), quantity selector, large "Adicionar ao Carrinho" button
- Tabs for Descrição, Especificações, Avaliações below

### Shopping Cart
- Slide-in drawer from right
- Product thumbnail, name, quantity controls, price per line
- Subtotal, total at bottom
- "Finalizar Compra" button leading to checkout

### Contact Form
- Two-column on desktop (form left, info/map right)
- Fields: Nome, Email, Telefone, Mensagem
- Blue submit button

### WhatsApp Button
- Fixed position: bottom-6 right-6
- Floating circular button with WhatsApp icon
- Green background (#25D366)
- Subtle pulse animation
- z-index above other content

### Footer
- Three-column layout: Company info, Quick links, Contact/Social
- Dark blue background with white/light gray text
- Social icons in brand colors
- Copyright bar at bottom

## Animations
**Strategic Use Only:**
- Smooth page transitions (fade-in on load)
- Card hover effects (transform scale, shadow)
- Button hover states (slight brighten, scale)
- Cart drawer slide-in animation
- Mobile menu slide/fade
- Scroll-triggered fade-in for sections (subtle, once)
- **No** parallax, **no** continuous animations

## Images
**Required Images:**
- **Hero:** Large, high-quality image of modern printing equipment or colorful printed materials in action (full-width, 1920x800px)
- **Service Cards:** Professional photos of each product type - business cards fanned out, colorful flyers, tri-fold folders, branded paper bags (600x600px each)
- **Product Grid:** Clean product shots on white background for each item (800x800px)
- **Product Detail:** Multiple angles of products, close-ups showing quality/texture (1200x1200px gallery)
- **Contact Section:** Optional - photo of the physical shop or happy customer

**Image Treatment:**
- High quality, professional photography style
- Consistent white or subtle gradient backgrounds for products
- Bright, well-lit, colors that pop
- Show products in realistic use contexts where appropriate

## Responsive Behavior
**Breakpoints:**
- Mobile: < 768px (stacked layouts, single column)
- Tablet: 768px - 1024px (2 columns for products/services)
- Desktop: > 1024px (full grid layouts)

**Mobile-Specific:**
- Hamburger navigation
- Single column product grid
- Stacked product detail (image above, info below)
- Touch-optimized button sizes (min h-12)
- Bottom sticky cart CTA on product pages

## Key UX Patterns
- Breadcrumb navigation on product pages
- Product filtering/sorting on shop page
- Clear cart count badge in header
- Loading states for add-to-cart actions
- Success messages/toasts for cart updates
- Guest checkout option
- Trust badges near checkout (secure payment icons)

This design creates a modern, vibrant e-commerce experience that builds trust while showcasing Gráfica Bento's printing capabilities through high-quality visuals and streamlined purchasing flows.