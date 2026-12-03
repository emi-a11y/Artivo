---
name: Artivo
description: An art-first digital marketplace balancing immersive discovery with clear commerce and administration.
colors:
  ember-orange: "#FF6200"
  orange-deep: "#E05600"
  orange-text: "#C24A00"
  gallery-yellow: "#FFCC00"
  deep-charcoal: "#1A1A1A"
  charcoal-surface: "#262626"
  paper-white: "#FFFFFF"
  warm-image-mat: "#F4F1EA"
  muted-gray: "#6B6B6B"
  divider-gray: "#D6D6D6"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "calc(1.75rem + 1.6vw)"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 0.7vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  action:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  showcase:
    fontFamily: "Bricolage Grotesque, Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.2rem)"
    fontWeight: 700
    letterSpacing: "-0.01em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  tile: "14px"
  feature: "22px"
  showcase: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ember-orange}"
    textColor: "{colors.paper-white}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "8px 24px"
  button-outline:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.orange-text}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  search-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.deep-charcoal}"
    rounded: "{rounded.pill}"
    height: "37px"
  storefront-navigation:
    backgroundColor: "{colors.deep-charcoal}"
    textColor: "{colors.paper-white}"
    height: "64px"
  artwork-card:
    textColor: "{colors.deep-charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
  gallery-artwork-card:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.xl}"
    padding: "10px"
  category-tile:
    backgroundColor: "{colors.deep-charcoal}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tile}"
    padding: "14px 18px"
    height: "190px"
  featured-slide:
    rounded: "{rounded.feature}"
    height: "460px"
  artist-photo-card:
    rounded: "{rounded.showcase}"
    width: "300px"
    height: "440px"
  admin-status-marker:
    textColor: "{colors.deep-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
---

# Design System: Artivo

## Overview

**Creative North Star: "The Artist’s Studio Market"**

Artivo pairs an artist-led marketplace with an immersive gallery stage. Charcoal frames featured work; Ember Orange and Gallery Yellow guide discovery and purchase. White and warm image-mat surfaces give catalog browsing and administration a calmer, more scan-friendly counterpoint.

Inter is the shared interface voice. Bricolage Grotesque is a local accent for the artist showcase, not a second global type system. Everyday controls stay direct and tactile; expressive movement belongs to image-led showcases and purposeful transitions, while artwork remains the focus.

**Key Characteristics:**
- Art-first compositions with high-contrast gallery bands.
- Clear commerce actions in Ember Orange; Gallery Yellow signals emphasis and active states.
- Lighter catalog and admin surfaces balance the immersive dark sections.
- Soft elevation responds to interaction instead of separating every surface.

## Colors

The palette pairs Ember Orange and Gallery Yellow with deep charcoal, then uses white and warm neutrals where people scan details or complete tasks. The YAML tokens above are the source of truth for every named color.

### Primary
- **Ember Orange** (`colors.ember-orange`): Primary calls to action, selected emphasis, and warm accents against dark surfaces.
- **Deep Ember** (`colors.orange-deep`): A darker orange for pressed or hover fills.
- **Readable Ember** (`colors.orange-text`): Text links and prices on light backgrounds, where the brighter orange is not the text color.

### Secondary
- **Gallery Yellow** (`colors.gallery-yellow`): Active markers, short labels, focus accents, and high-contrast details on charcoal.

### Neutral
- **Deep Charcoal** (`colors.deep-charcoal`): Storefront navigation, hero and showcase bands, and admin sidebar.
- **Raised Charcoal** (`colors.charcoal-surface`): Dark artwork-card surfaces that need separation without a light border.
- **Gallery White** (`colors.paper-white`): Catalog, form, and admin work surfaces.
- **Warm Image Mat** (`colors.warm-image-mat`): A soft backing for artwork media and image placeholders.
- **Muted Gray** (`colors.muted-gray`): Supporting text and secondary information.
- **Divider Gray** (`colors.divider-gray`): Quiet outlines and separators.

### Named Rules
**The Orange-on-Paper Rule.** Use Readable Ember for small orange text on white; reserve Ember Orange primarily for fills and accents.

**The Yellow-on-Charcoal Rule.** Gallery Yellow is a signal color for dark surfaces, not a body-text color on white.

## Typography

**Display Font:** Inter (with system sans-serif fallbacks)  
**Body Font:** Inter (with system sans-serif fallbacks)  
**Label/Mono Font:** Inter; no dedicated mono face is part of the storefront system.

**Character:** Inter keeps catalog and administrative information compact and familiar. Bricolage Grotesque adds a more expressive voice to the artist showcase without competing with the artwork elsewhere.

### Hierarchy
- **Display** (`typography.display`): The homepage hero headline and high-priority page titles.
- **Headline** (`typography.headline`): Section headings and editorial group labels.
- **Body** (`typography.body`): Descriptions, supporting details, and catalog metadata.
- **Action** (`typography.action`): Button labels and prominent purchase actions.
- **Label** (`typography.label`): Eyebrows, compact metadata, and small uppercase section markers.
- **Showcase** (`typography.showcase`): Artists carousel and portfolio headings only.

### Named Rules
**The Artist-Only Accent Rule.** Keep Bricolage Grotesque within the artist showcase; the rest of the interface speaks in Inter.

## Layout

The storefront uses Bootstrap’s responsive container and grid: broad, edge-to-edge dark bands for the hero and featured art; contained, lighter sections for categories and catalog browsing. The category grid and artwork results gain columns as space allows, then collapse to compact two-column layouts on phones. The featured carousel clips its horizontal track rather than turning the whole page into a sideways scroller.

The home page alternates immersive dark showcases with quieter catalog surfaces. The dark browse treatment is a deliberate browsing mode, not a mandate to make every commerce or account page dark. Artist portfolios place the artist image beside the artwork grid on desktop and above it on mobile.

At wide desktop sizes, storefront content uses a 1280px container cap. Home sections use generous vertical separation, reduced on small screens. The storefront navigation stays sticky; the admin workspace uses a 240px desktop sidebar and a 64px top bar, switching to an off-canvas sidebar on smaller screens. Dashboard content can expand wider than the standard admin column.

## Elevation & Depth

Depth is tonal first: charcoal and white surfaces establish the major layers, while soft shadows and glows clarify a hover, a floating control, or a modal. Most catalog cards are quiet at rest. The shadow vocabulary is recorded in `.impeccable/design.json` so the same values can be reused without inventing a heavier surface style.

### Shadow Vocabulary
- **Action glow:** The soft orange halo on the login call to action; use sparingly on primary actions.
- **Artwork lift:** The deeper charcoal shadow on the dark browse-card hover state; keep it tied to interaction.
- **Modal elevation:** A broad, soft shadow that separates a dialog from its backdrop.

### Named Rules
**The Tonal-First Rule.** Use surface contrast before shadow; reserve elevation for a clear layer or interactive response.

## Shapes

The form language is rectangular with softened corners. Compact controls use the smallest radii; artwork, category, feature, and artist cards take progressively rounder silhouettes. Search fields and state markers use pill shapes. Artwork images are cropped or contained according to their role, with warm mats and soft gradients protecting legibility without masking the image.

## Components

### Buttons
Buttons feel tactile and direct. Primary actions use Ember Orange with white text; outlined actions use a darker orange label on a light surface and become filled on hover. The dark inverse uses Gallery Yellow against charcoal. Keep visible focus outlines and gate lift or glow effects to hover-capable pointers.

### Inputs / Fields
Search and form fields remain white and familiar, with a quiet border at rest. Focus moves the border to Ember Orange and adds a restrained orange ring. The global search is pill-shaped; ordinary form fields use softly rounded corners.

### Navigation
The storefront uses a sticky charcoal bar with the Artivo mark, a white pill search field, white links, a yellow active state, and an orange sign-in action. On mobile, the links collapse behind the standard menu control. The admin has a separate dark sidebar and orange top bar while preserving the same brand vocabulary.

### Cards / Containers
Light catalog cards stay visually open on white; image, title, artist, and price establish the hierarchy. The dark browse variant uses a raised-charcoal surface, a restrained border, and a slight hover lift. Admin cards use light borders and mostly stay flat, with the dashboard reserving stronger color and shadow for summary metrics.

### Category Tiles
Photo-backed category tiles anchor labels at the bottom over a dark gradient. A short yellow underline grows on hover. Empty categories retain a charcoal base with a soft orange glow instead of a blank box.

### Showcase Carousels
The featured-art and artist bands use clipped horizontal tracks, layered image gradients, and clear active-card states. The artist portfolio preserves one photo element as it moves from carousel to its detail slot; artwork remains actionable throughout. Reduced-motion preferences remove positional motion.

### Admin Status
Payment and order status uses a small marker whose fill state carries meaning: solid, half-filled, or outline. Do not rely on color alone to distinguish states.

## Do's and Don'ts

### Do:
- **Do** use Ember Orange for primary actions and Readable Ember for small orange text on light surfaces.
- **Do** use Gallery Yellow as a short emphasis on charcoal, or with dark text when it is a button fill.
- **Do** let artwork occupy the strongest visual area in gallery and catalog components.
- **Do** keep focus states visible and make hover-only movement conditional on a fine pointer.
- **Do** preserve a quieter light surface for dense browsing, forms, and administrative work.

### Don't:
- **Don't** use bright Ember Orange as small text on white when Readable Ember is available.
- **Don't** use Gallery Yellow as small body text on a white surface.
- **Don't** add persistent shadows to every card; let surface tone and spacing do most of the grouping.
- **Don't** apply the dark showcase treatment to every storefront or admin page.
- **Don't** use color alone to communicate payment or order status.
