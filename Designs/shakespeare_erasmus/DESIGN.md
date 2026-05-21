---
name: Shakespeare Erasmus
colors:
  surface: '#131317'
  surface-dim: '#131317'
  surface-bright: '#39393d'
  surface-container-lowest: '#0e0e12'
  surface-container-low: '#1b1b1f'
  surface-container: '#1f1f23'
  surface-container-high: '#2a292e'
  surface-container-highest: '#353439'
  on-surface: '#e4e1e7'
  on-surface-variant: '#d8c0ce'
  inverse-surface: '#e4e1e7'
  inverse-on-surface: '#303034'
  outline: '#a08b98'
  outline-variant: '#53424d'
  surface-tint: '#fface8'
  primary: '#fface8'
  on-primary: '#5e0053'
  primary-container: '#a0238e'
  on-primary-container: '#ffc3ec'
  inverse-primary: '#a32691'
  secondary: '#ffb4a2'
  on-secondary: '#621100'
  secondary-container: '#cf2e00'
  on-secondary-container: '#ffece8'
  tertiary: '#6ed7d7'
  on-tertiary: '#003737'
  tertiary-container: '#006768'
  on-tertiary-container: '#7de6e6'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd7f0'
  primary-fixed-dim: '#fface8'
  on-primary-fixed: '#3a0033'
  on-primary-fixed-variant: '#840076'
  secondary-fixed: '#ffdad2'
  secondary-fixed-dim: '#ffb4a2'
  on-secondary-fixed: '#3d0700'
  on-secondary-fixed-variant: '#8a1c00'
  tertiary-fixed: '#8bf3f4'
  tertiary-fixed-dim: '#6ed7d7'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#004f50'
  background: '#131317'
  on-background: '#e4e1e7'
  surface-variant: '#353439'
typography:
  display-lg:
    fontFamily: Noto Serif
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Noto Serif
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-edge: 40px
  section-gap: 120px
---

## Brand & Style

The visual identity of this design system is built upon a foundation of "Modern Mysticism"—a blend of classical literary sophistication and contemporary digital artistry. The design evokes an atmosphere of an evening at a premium festival: dark, immersive, and crackling with creative energy. 

The aesthetic leverages **Glassmorphism** to create a sense of depth and layering, simulating translucent playbills and stage scrims. This is contrasted with sharp, high-fidelity typography and fluid particle effects that suggest the "magic" of the theater. The experience focuses on storytelling through cinematic scale, using wide vistas of deep color and focused spotlights of light to guide the user's journey.

## Colors

This design system utilizes a "Midnight Festival" palette. The background strategy is strictly dark-mode, employing three tiers of deep blacks and purples to create structural hierarchy without the need for heavy borders. 

The brand identity is expressed through a tri-color linear gradient (Magenta to Orange to Teal), representing the spectrum of dramatic emotions. This gradient should be used sparingly for high-impact moments, such as primary calls-to-action or active state indicators. Gold (#F9B233) is reserved exclusively for "Prestige" elements—awards, special highlights, and critical links—acting as a visual spotlight within the dark environment.

## Typography

The typographic system pairs the intellectual, literary authority of **Noto Serif** with the clean, modern warmth of **Be Vietnam Pro**. 

- **Headlines:** Use Noto Serif for all storytelling and editorial moments. Large display sizes should use tight line-heights to feel like modern book covers.
- **Body:** Be Vietnam Pro ensures high readability against dark backgrounds. Use the 'Regular' weight for standard text and 'Medium' for emphasis.
- **System UI:** **Inter** is used for utility elements like navigation labels, tags, and form inputs, providing a functional contrast to the more decorative brand fonts.

## Layout & Spacing

This design system follows a **Fixed Grid** model for primary content containers to maintain a cinematic, editorial feel. The layout is centered on a 12-column grid with generous 24px gutters.

To enhance the "Immersive" personality, sections are separated by significant vertical whitespace (120px+), allowing each piece of content to breathe and feel like a distinct "act" in a play. Use the 8px base unit for all component-level spacing (padding, margins, and gaps) to ensure mathematical harmony across the UI.

## Elevation & Depth

Depth in this design system is achieved through light and transparency rather than traditional drop shadows.

1.  **Glassmorphism:** All functional containers (cards, navigation bars, modals) use a backdrop blur of 10px-16px. Surfaces should have a 10% white fill and a subtle 1px border (White at 15% opacity) to define edges against the deep background.
2.  **Soft Lighting:** Use radial gradients of low-opacity brand colors (#A0238E or #234A9B) positioned behind glass panels to create a "stage light" effect.
3.  **Z-Index Logic:** Components closer to the user are lighter and more transparent; background layers are darker and more opaque.

## Shapes

The shape language is defined by fluid, organic "Pill" geometry. This softness counters the serious tone of the serif typography, making the experience feel welcoming and magical.

- **Primary Elements:** Buttons, tags, and search bars must use a full pill radius.
- **Container Elements:** Large glass panels and cards use a `rounded-xl` (1.5rem) radius to maintain the soft aesthetic while providing enough structure for content.
- **Interactive States:** On hover, pill elements may expand slightly in scale (1.02x) to reinforce the tactile, "squishy" nature of the interactive elements.

## Components

### Buttons
Primary buttons are pill-shaped with the Brand Gradient (#A0238E to #E43D12). They feature a soft outer glow in the primary magenta hue. Text is always Primary White. Secondary buttons use a glass effect with a subtle gold border.

### Glass Panels (Cards)
Cards should not have solid backgrounds. Use the 10px blur effect with a 1px stroke. For storytelling cards, include a "Particle" overlay—tiny, low-opacity white dots—at the bottom of the card to suggest magic dust.

### Input Fields
Inputs are dark surfaces (#0F0F14) with a pill-shape and a 1px border that transitions to the brand gradient when focused.

### Chips & Tags
Small pill-shaped elements using the Accent colors (Festival Red, Yellow, Blue) at 20% opacity with matching colored text for categorization (e.g., "Drama", "Workshop", "Live").

### Lighting Effects
Include "Spotlight" components: large, blurred radial gradients that sit behind the main content, slowly pulsating or moving slightly to provide a dynamic, living background.