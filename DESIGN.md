---
name: Orchid & Ether
colors:
  surface: '#fef7ff'
  surface-dim: '#dfd8e2'
  surface-bright: '#fef7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f1fc'
  surface-container: '#f3ebf6'
  surface-container-high: '#ede6f0'
  surface-container-highest: '#e7e0eb'
  on-surface: '#1d1a22'
  on-surface-variant: '#4a4452'
  inverse-surface: '#322f37'
  inverse-on-surface: '#f6eef9'
  outline: '#7b7483'
  outline-variant: '#ccc3d4'
  surface-tint: '#6f46b9'
  primary: '#340075'
  on-primary: '#ffffff'
  primary-container: '#4c1d95'
  on-primary-container: '#b994ff'
  inverse-primary: '#d3bbff'
  secondary: '#635b6e'
  on-secondary: '#ffffff'
  secondary-container: '#e9def5'
  on-secondary-container: '#696174'
  tertiary: '#411d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#622f00'
  on-tertiary-container: '#e19760'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ebdcff'
  primary-fixed-dim: '#d3bbff'
  on-primary-fixed: '#260059'
  on-primary-fixed-variant: '#572ba0'
  secondary-fixed: '#e9def5'
  secondary-fixed-dim: '#cdc2d9'
  on-secondary-fixed: '#1e1929'
  on-secondary-fixed-variant: '#4a4456'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb784'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#6e3908'
  background: '#fef7ff'
  on-background: '#1d1a22'
  surface-variant: '#e7e0eb'
  champagne-gold: '#E2C48E'
  rose-gold: '#E7A89A'
  off-white: '#FAFAFA'
  lavender-grey: '#F1F0F5'
  surface-glass: rgba(255, 255, 255, 0.7)
typography:
  display-xl:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.03em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style

This design system embodies "Quiet Luxury" through a fusion of **Minimalism** and **Glassmorphism**. It is tailored for a high-end creative audience that values artisanal precision and editorial aesthetics. The visual narrative balances the "High Shine" of professional nail artistry with a sophisticated, airy atmosphere.

The emotional response should be one of immediate trust, exclusivity, and creative inspiration. By utilizing generous whitespace, pearlescent textures, and a refined color palette, the UI transitions from a mere digital interface into a digital atelier.

## Colors

The palette is anchored by a deep **Royal Orchid** primary color, signifying creativity and luxury. This is contrasted against an ultra-clean **Off-White** background and **Lavender Grey** surfaces to maintain an airy feel.

**Champagne and Rose Gold** are used sparingly for interactive accents, iconography, and decorative "high-shine" moments. **Pearlescent Gradients** should transition softly from `lavender-grey` to `off-white` with a 5% opacity overlay of `champagne-gold` to simulate a shimmer effect on cards and containers.

## Typography

The typographic system follows an editorial "High-Fashion" hierarchy. **Playfair Display** serves as the primary serif for all headlines, providing a classic, authoritative luxury feel. 

**Montserrat** is selected for body copy and labels, utilized in lighter weights (300-400) with increased letter spacing to ensure the text feels "airy" and modern. Large display headers should occasionally use italic styles for emphasized artistic flair.

## Layout & Spacing

The layout utilizes a **Fixed Grid** philosophy for desktop to maintain a boutique, curated feel, centering content within a 1280px max-width container. 

- **Sectioning:** High vertical rhythm with 120px padding between major sections to allow the design to "breathe."
- **Grid:** A 12-column grid with generous 24px gutters.
- **Mobile:** Transition to a single-column fluid layout with 20px side margins. Padding between sections reduces to 64px on mobile devices.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows.

- **Glass Surfaces:** Navigation bars and floating cards use a `surface-glass` fill with a `backdrop-filter: blur(12px)`.
- **Soft Glows:** Primary buttons and active badges feature a very soft, diffused drop shadow tinted with the `primary_color` at 15% opacity to simulate a subtle neon "glow" or high-shine reflection.
- **Micro-borders:** Use 1px solid borders in `champagne-gold` at 20% opacity to define edges on glass elements without adding visual weight.

## Shapes

The shape language is consistently **Rounded**. Cards and primary UI containers use a 1rem (16px) radius to feel approachable and sophisticated.

Pill shapes are reserved strictly for badges and interactive chips. Hero images should utilize an **Organic Mask** (asymmetric rounded corners or a soft "blob" shape) to break the rigidity of the grid and emphasize the artistic nature of nail design.

## Components

### Buttons
- **Primary:** Solid `primary_color` fill, white text, 0.5rem roundedness. On hover, apply a soft glow and a subtle scale increase (1.02x).
- **Secondary:** Transparent background with a `champagne-gold` 1.5px border and matching text.

### Hero Section
- Use **Display-XL** typography for the artist's name.
- The hero image must be framed in a "Premium Frame"—a thin 1px gold border offset from the image by 12px, creating a layered, gallery-style effect.

### Badges & Chips
- All badges are pill-shaped.
- Use `surface-glass` with a `label-caps` font style. Active states should have a soft inner-glow.

### Cards
- Portfolio and service cards use `lavender-grey` backgrounds with a 1px `off-white` top border to create a "sheen."
- Image-heavy cards should use a slight zoom effect on the image when the card is hovered.

### Input Fields
- Underline-only style with a `lavender-grey` base. The line should animate to `primary_color` on focus, accompanied by a floating label in `label-caps`.