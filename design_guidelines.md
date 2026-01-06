# Design Guidelines: Menta Agencia Landing Page

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern creative agency websites (Vercel, Stripe, Linear) combined with vibrant digital agency aesthetics. This project is experience-focused with strong visual identity needs.

## Core Design Principles
- Bold, confident typography with generous spacing
- Vibrant accent colors (Blue, Green, Terracotta) against neutral base
- Clean, modern layouts with strategic use of asymmetry
- Professional yet approachable tone

---

## Typography System

**Primary Font**: Inter (Google Fonts)
- Headings: 700 weight
- Body: 400 weight
- Buttons/CTAs: 600 weight

**Scale**:
- Hero headline: text-5xl md:text-6xl lg:text-7xl
- Section titles: text-3xl md:text-4xl lg:text-5xl
- Card titles: text-xl md:text-2xl
- Body text: text-base md:text-lg
- Small text/labels: text-sm

---

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-16 md:py-24 lg:py-32
- Card padding: p-6 md:p-8
- Element spacing: gap-6 to gap-12

**Container Strategy**:
- Max-width: max-w-7xl for most sections
- Full-width sections with contained content: w-full with inner max-w-7xl mx-auto px-6

---

## Section Structure

### 1. Navigation
Fixed header with transparent-to-solid scroll transition
- Logo left, navigation center, CTA button right
- Links: HOME, PLANES, SERVICIOS, NOSOTROS, TRABAJEMOS JUNTOS
- Mobile: Hamburger menu

### 2. Hero Section
**Layout**: Asymmetric two-column (40/60 split on desktop)
- Left: Bold headline "PENSAMOS DISTINTO, CREAMOS MEJOR" + agency description + CTA
- Right: Large hero image (vibrant workspace or creative team)
- Height: min-h-screen on desktop, natural height on mobile
- Background: Subtle gradient or geometric pattern

### 3. Value Proposition
Full-width banner with centered text
- "Sabemos que buscas una agencia digital que vea tu publicidad"
- Subtext explaining specialization
- py-20 spacing

### 4. Pricing Plans (3-column grid)
**Grid**: grid-cols-1 md:grid-cols-3 gap-8
- Cards with subtle borders, hover elevation
- Each card: Plan name, feature list with checkmarks, price (if applicable)
- Middle card slightly elevated or highlighted

### 5. Interactive Services Grid
**Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Each service card: Solid color block (Blue #3B82F6, Green #10B981, Terracotta #F97316)
- White text, service icon, title, (+) button
- Click triggers modal with detailed service description
- Cards: aspect-square with flex items-center justify-center

**Modal Design**:
- Centered overlay with backdrop blur
- max-w-2xl container
- Close button (X) top-right
- Service title, full description, optional CTA

### 6. Agency Description
Two-column layout (desktop)
- Left: "¿Qué es una agencia de diseño y marketing digital?" heading
- Right: Detailed text about services
- Include supporting image or illustration

### 7. Team Section
"EQUIPO MENTA" heading
- Feature founder profile with photo and bio
- Grid of team members if applicable (grid-cols-2 md:grid-cols-4)

### 8. Client Logos/Trust Section
"Marcas que han confiado en nuestra agencia"
- Logo grid: grid-cols-3 md:grid-cols-5 lg:grid-cols-6
- Grayscale logos with opacity, hover to full color

### 9. Contact Form
**Layout**: Two-column on desktop
- Left: Form fields (Name, Email, Phone, Budget, Message)
- Right: Contact information, map, or visual element
- Form styling: Outlined inputs with focus states, primary color submit button
- Input height: h-12, text area: h-32

### 10. Footer
Multi-column grid
- Company info, Quick links, Services, Contact details
- Bottom bar: "Desarrollado por webmakerchile.com" (right-aligned, subtle)
- Social media icons

---

## Component Library

**Buttons**:
- Primary: Solid fill, rounded-lg, px-8 py-3, font-semibold
- Secondary: Border only, same padding
- All buttons: Smooth hover scale (scale-105) and shadow

**Cards**:
- Rounded corners: rounded-xl
- Subtle shadows: shadow-md, hover:shadow-xl
- Padding: p-6 to p-8

**Inputs**:
- Outlined style with focus ring
- Rounded: rounded-lg
- Height: h-12 for inputs, h-32 for textarea

**Modal**:
- Fixed overlay with backdrop-blur
- Card elevation: shadow-2xl
- Smooth entrance animation (fade + scale)

---

## Images

**Hero Image**: Vibrant, professional photo of creative team collaborating or modern workspace. Positioned right side of hero section. Size: minimum 800x600px.

**Team Section**: Founder headshot (square, 400x400px) and team member photos if applicable.

**Service Icons**: Use Heroicons (outline style) for service cards and feature lists.

**Client Logos**: Placeholder for brand logos in trust section.

---

## Interactions

**Service Cards**: Click (+) button to expand modal with service details
**Modal**: Smooth fade-in animation, backdrop blur, close on overlay click or X button
**Navigation**: Smooth scroll to sections on anchor link clicks
**Buttons**: Subtle scale and shadow on hover
**Cards**: Gentle elevation increase on hover

---

## Responsive Behavior

**Breakpoints**:
- Mobile: base (< 768px) - Single column stacking
- Tablet: md (768px+) - 2-column grids
- Desktop: lg (1024px+) - 3-column grids, multi-column layouts

**Mobile-Specific**:
- Hero: Stack vertically, image below text
- Services: Single column card stack
- Pricing: Vertical stack with consistent spacing
- Form: Single column

---

## Accessibility

- Focus states on all interactive elements (ring-2 ring-offset-2)
- Proper heading hierarchy (h1 > h2 > h3)
- Alt text for all images
- ARIA labels for icon buttons
- Keyboard navigation for modals (Esc to close)
- Form labels properly associated with inputs