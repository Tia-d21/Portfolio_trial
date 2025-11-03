# Design Guidelines: Tiya's Portfolio - Dark Luxury Aesthetic

## Design Approach
Reference-based approach inspired by luxury brand websites and premium tech portfolios (e.g., Apple's minimalism, Stripe's restraint, with luxury fashion influences). The design should feel like a modern creative tech portfolio with an elegant, moody atmosphere—not corporate, not gaming-style neon.

## Core Design Principles
- **Dark Luxury**: Sophisticated, calm, modern with intentional restraint
- **Poetic Confidence**: Self-building energy, not aggressive "hire me" vibes
- **Intentional Motion**: Smooth micro-animations that enhance, never distract
- **Glass Morphism**: Soft blurred glass effects for depth and elegance

## Typography
- **Primary Font**: Inter (300, 400, 600 weights) for body, UI elements, and headings
- **Accent Font**: Playfair Display (400, 600, 700) for hero headlines and section titles
- **Hierarchy**:
  - Hero headline: Playfair Display, 3xl-5xl, elegant spacing
  - Section titles: Playfair Display, 2xl-3xl, soft gold accent
  - Body text: Inter, base-lg, light weight for readability
  - UI elements: Inter, sm-base, medium weight

## Color Palette
- **Base**: Deep black (#0a0a0a) and charcoal (#1a1a1a, #2a2a2a)
- **Accent**: Soft gold (#d4af37, #c9a961) with reduced opacity variants
- **Glass Effects**: White/gold with 5-15% opacity, backdrop blur
- **Text**: Warm whites (#f5f5f5, #e5e5e5) with soft gold tints on hover
- **Glow Effects**: Subtle gold radial gradients, low opacity

## Layout System
- **Spacing Units**: Tailwind 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- **Container**: max-w-6xl for content sections, max-w-7xl for full layouts
- **Grid**: Use CSS Grid for projects (2-3 columns on desktop, 1 on mobile)
- **Vertical Rhythm**: py-16 to py-24 for section spacing, py-32 for hero

## Component Library

### Navigation
- Sticky glass morphism navbar with subtle backdrop blur
- Soft gold underline on active/hover states
- Mobile: Elegant slide-in menu with glass background

### Hero Section (Home)
- Full viewport height with centered content
- Warm glowing text animation on main headline (subtle gold glow pulse)
- Poetic tagline with fade-in animation
- Short intro text with staggered reveal
- No background image—use gradient overlays and subtle particles/noise texture
- Soft scroll indicator with gold accent

### About Page
- Three-section layout: Journey + Background + Values
- Visual grid with elegant spacing and glass card containers
- Skills displayed as badge-style pills with glass effect backgrounds
- Organized by category (Web & Backend, Mobile, Creative)
- Subtle hover lift animation on skill badges

### Projects Section
- Card-based grid layout (2-3 columns)
- Glass morphism cards with soft borders
- Hover state: Gold glow border + subtle lift transform
- Placeholder thumbnails with gradient overlays
- Smooth transitions on all interactions (0.3s ease-out)
- Project metadata in elegant typography

### Contact Page
- Clean centered form with glass input fields
- Soft gold border focus states
- Submit button with neon glow effect on hover (gold accent)
- Form labels in elegant Inter light weight
- Validation states with subtle color shifts

## Animations & Interactions
- **Text Fade-ins**: Opacity 0 to 1, translate-y slight movement (20px)
- **Scroll Reveals**: Elements fade and slide up on viewport entry
- **Card Hover**: Transform scale(1.02), gold glow shadow, 0.3s ease
- **Hero Glow**: Gentle pulse animation on headline (2-3s cycle)
- **Glass Shimmer**: Subtle gradient shift on glass elements (optional)
- **Page Transitions**: Smooth fade between routes (if using React/Next.js)

## Glass Morphism Effects
```
Background: rgba(255, 255, 255, 0.05-0.1)
Border: 1px solid rgba(212, 175, 55, 0.2)
Backdrop filter: blur(12px)
Box shadow: Soft gold glow on hover
```

## Images
- **No large hero image** - use dark gradient backgrounds with subtle textures
- **Project Thumbnails**: Placeholders with aspect ratio 16:9, gradient overlays
- **Optional**: Subtle grain/noise texture overlay on dark backgrounds for depth
- **Profile Photo (About)**: Small circular image with soft gold border glow

## Responsive Behavior
- **Desktop (lg+)**: Full multi-column layouts, generous spacing
- **Tablet (md)**: 2-column grids, adjusted spacing
- **Mobile**: Single column, stack all content, maintain glass effects
- Touch-friendly interactive elements (min 44px tap targets)

## Accessibility
- WCAG AA contrast ratios maintained despite dark theme
- Focus states with visible gold outlines
- Semantic HTML throughout
- Screen reader-friendly navigation and form labels

## Code Organization
- Clear section comments for easy content editing
- Reusable component classes (glass-card, gold-glow, etc.)
- Separate CSS/JS files organized by feature
- Placeholder comments for project images and content

## Tone & Content Style
- Soft, poetic, confident, introspective
- "I'm not rushing the future — I'm shaping it slowly"
- Avoid aggressive corporate language
- Emphasize learning journey, not achievements