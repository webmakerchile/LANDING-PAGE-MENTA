# Menta Agencia Landing Page

## Overview

This is a professional landing page for Menta Agencia, a digital marketing agency. The project is built as a React single-page application with an Express backend, featuring a modern design with interactive service cards, pricing plans, team information, and a contact form. The architecture is designed to be modular and scalable, with future migration to Shopify in mind.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router) with routes for landing page (`/`) and blog placeholder (`/blog`)
- **Styling**: Tailwind CSS with custom theme configuration including brand colors (menta-green, menta-blue, menta-terracotta)
- **UI Components**: Shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **State Management**: React Query (TanStack Query) for server state, React Hook Form with Zod for form validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Component Structure
The frontend uses a modular component architecture designed for future Shopify migration:
- `Hero.tsx` - Main hero section with headline and CTA
- `ServicesGrid.tsx` - Interactive service cards with modal popups
- `PricingPlans.tsx` - Three-tier pricing display
- `ContactForm.tsx` - Functional contact form with validation
- `Navigation.tsx` - Fixed header with scroll-based transparency
- `Footer.tsx` - Site footer with credits

### Configuration Pattern
A centralized `siteConfig.ts` file manages all content strings, making future CMS integration straightforward. This includes navigation items, service details, pricing plans, and team information.

### Backend Architecture
- **Runtime**: Node.js with Express
- **API**: RESTful endpoints under `/api/` prefix
- **Storage**: In-memory storage (MemStorage class) with interface ready for database migration
- **Database Schema**: Drizzle ORM configured for PostgreSQL (schema defined but using memory storage currently)

### API Endpoints
- `POST /api/contact` - Submit contact form messages
- `GET /api/contact` - Retrieve contact messages (admin use)

### Build System
- Development: Vite dev server with HMR
- Production: Custom build script using esbuild for server bundling and Vite for client

## External Dependencies

### Core Dependencies
- **PostgreSQL**: Configured via Drizzle ORM (DATABASE_URL environment variable required for database features)
- **Drizzle Kit**: Database migrations stored in `/migrations` directory

### UI/UX Libraries
- Radix UI primitives for accessible components
- Framer Motion for animations
- Lucide React for icons
- Embla Carousel for carousels
- Vaul for drawer components

### Form Handling
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for Zod integration

### Development Tools
- TypeScript with strict mode
- Tailwind CSS with PostCSS
- Vite with React plugin
- Replit-specific plugins for development banner and cartographer

## Shopify Theme (shopify-theme/)

A complete Shopify-compatible version of the landing page lives in `shopify-theme/`. It mirrors all React components as Liquid sections with editable schemas for the Shopify admin.

### Structure
- `layout/theme.liquid` - Main HTML wrapper (loads fonts, CSS, JS)
- `templates/index.json` - Homepage template referencing all sections with default content
- `sections/` - 11 Liquid sections, each with `{% schema %}` for Shopify admin editing:
  - `menta-navigation.liquid` - Fixed header with top banner, logo, nav menu, mobile hamburger
  - `menta-hero.liquid` - Hero with image, text, CTA button, green banner
  - `menta-pricing.liquid` - Three pricing plan cards (block-based)
  - `menta-services.liquid` - Service grid cards with modal popups (block-based)
  - `menta-agency-description.liquid` - Agency description with image
  - `menta-team.liquid` - Team members grid (block-based)
  - `menta-founder.liquid` - Founder section with decorative elements
  - `menta-client-logos.liquid` - Client logos grid (block-based)
  - `menta-contact.liquid` - Contact form using Shopify's built-in `{% form 'contact' %}`
  - `menta-footer.liquid` - Footer with links, services, contact info, credits
  - `menta-whatsapp.liquid` - Floating WhatsApp button
- `snippets/` - SVG icon snippets (instagram, plus, x, message-circle, mail, map-pin)
- `assets/menta-theme.css` - All styles (no Tailwind dependency, pure CSS)
- `assets/menta-theme.js` - Scroll, mobile menu, and modal interactivity
- `config/settings_schema.json` - Theme-level settings (brand colors, social links)
- `config/settings_data.json` - Default settings values
- `locales/es.default.json` - Spanish locale

### How to Use
1. Zip the `shopify-theme` folder contents
2. Upload to Shopify Admin > Online Store > Themes > Add theme > Upload zip
3. Customize sections from the Shopify theme editor
4. Upload images (hero, team photos, plan illustrations) via Shopify's asset manager