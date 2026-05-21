---
name: Cinematic Nocturne
colors:
  surface: '#1c0f1a'
  surface-dim: '#1c0f1a'
  surface-bright: '#443441'
  surface-container-lowest: '#160a15'
  surface-container-low: '#251723'
  surface-container: '#291b27'
  surface-container-high: '#342531'
  surface-container-highest: '#40303c'
  on-surface: '#f4dcec'
  on-surface-variant: '#dcbed4'
  inverse-surface: '#f4dcec'
  inverse-on-surface: '#3b2c38'
  outline: '#a4899d'
  outline-variant: '#564052'
  surface-tint: '#ffabf3'
  primary: '#ffabf3'
  on-primary: '#5b005b'
  primary-container: '#ff00ff'
  on-primary-container: '#510051'
  inverse-primary: '#a900a9'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#bfd043'
  on-tertiary: '#2d3400'
  tertiary-container: '#8a9a00'
  on-tertiary-container: '#282d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd7f5'
  primary-fixed-dim: '#ffabf3'
  on-primary-fixed: '#380038'
  on-primary-fixed-variant: '#810081'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#daed5c'
  tertiary-fixed-dim: '#bfd043'
  on-tertiary-fixed: '#1a1e00'
  on-tertiary-fixed-variant: '#434b00'
  background: '#1c0f1a'
  on-background: '#f4dcec'
  surface-variant: '#40303c'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  nav-label:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.15em
  metadata:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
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
  margin-x: 40px
  stack-lg: 64px
  stack-md: 32px
  stack-sm: 16px
---

## Brand & Style

This design system is built upon a **Cinematic Dark Fantasy** aesthetic, blending the intellectual heritage of classical literature with a futuristic, neon-tinted theatricality. It is designed for an audience that values premium, high-fidelity experiences, evoking a sense of mystery, depth, and exclusivity.

The visual language leans heavily into **Glassmorphism** and **Atmospheric Lighting**. The UI is treated like a digital stage—elements don't just sit on a screen; they emerge from the shadows, illuminated by "stage lights" (neon-magenta) and "stardust" (gold particles). The mood is dramatic, sophisticated, and immersive, utilizing high-contrast serif typography to anchor the classical theme against a highly modern, translucent interface.

## Colors

The palette is centered on a "Midnight Void" foundation. The primary background uses a vertical gradient transitioning from a deep navy top to a pure black bottom, creating an infinite sense of depth.

*   **Neon-Magenta (#ff00ff):** Used sparingly for active states, interactive indicators, and soft glows. It represents the "modern spark."
*   **Muted Gold (#d4af37):** Reserved for highlights, ornamental icons, and literary quotes, grounding the design in a "classical" era.
*   **Surface Depth:** Cards utilize a slightly lighter dark navy to separate from the background, enhanced by a subtle 1px border that carries a purple-to-transparent gradient.

## Typography

The typography system relies on a sharp contrast between the past and the future.

*   **The Serif (Playfair Display):** Used for headlines and names. It should be typeset with tight tracking to feel editorial and authoritative.
*   **The Sans (Manrope):** Used for navigation, metadata, and body text. 
*   **Styling Note:** All navigation elements and small labels must be uppercase with expanded letter spacing (minimum 15%) to maintain a clean, modern aesthetic that balances the ornate nature of the serif headings.

## Layout & Spacing

This design system uses a **Fluid Grid** with generous vertical breathing room to mimic the "grandeur" of a theater.

*   **Grid:** A 12-column system is used for desktop, collapsing to 1 column for mobile. 
*   **Rhythm:** Vertical spacing is aggressive (64px+) between major sections to prevent the dark UI from feeling claustrophobic.
*   **Margins:** A minimum of 40px side margins on desktop, reducing to 20px on mobile. 
*   **Alignment:** Content is primarily center-aligned for hero sections to maximize the cinematic impact, while functional grids (like team lists) use a standard left-to-right flow.

## Elevation & Depth

Hierarchy is established through **Light and Bloom** rather than standard drop shadows.

*   **Atmospheric Glows:** Use large, low-opacity radial gradients (Primary Magenta or Muted Gold) positioned behind key content blocks to pull them forward.
*   **Glassmorphism:** Cards should have a `backdrop-filter: blur(12px)` and a background opacity of roughly 60%.
*   **Subtle Inner Glow:** Interactive elements utilize a faint 1px inner stroke in Magenta to simulate a "backlit" effect.
*   **Particles:** Floating 1px to 3px gold circles (opacity 0.2 to 0.5) should be scattered randomly across the background to provide a sense of "dust in the spotlight."

## Shapes

The shape language is sophisticated and soft. 

*   **Cards:** All primary cards use a 24px corner radius (`rounded-xl` in this system), creating a "tablet" or "viewfinder" feel.
*   **Avatars:** Always circular to contrast against the sharp rectangular grids of the cards.
*   **Buttons:** Softly rounded (8px) or fully pill-shaped depending on the hierarchy. Secondary buttons should remain ghost-styled with only a border.

## Components

### Cards
Horizontal orientation is preferred for team profiles. Use a dark navy background with a 1px border that is most visible at the top-left (simulating a light source).

### Buttons & Navigation
*   **Active State:** Navigation items use a Magenta underline or glow.
*   **Main Hub Toggle:** Uses a pill-shape container with glassmorphism.

### Inputs & Fields
Input fields should be dark, with "ghost" borders that illuminate into a Magenta glow upon focus. Text should be Manrope 14px.

### Ornamental Elements
*   **Quotes:** Large serif quotes should be framed by Gold quote marks.
*   **Icons:** Use thin-stroke (1px) linear icons. Icons associated with "active" sections should adopt the Magenta glow.