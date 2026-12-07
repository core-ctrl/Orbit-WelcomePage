# Orbit design system

Orbit pairs a plain, product-led story with cyanotype illustrations and expressive type. Clarity takes priority over decoration.

## Color

- Ink `#0A0A0A` and paper `#F3F0EA` are the main surfaces.
- Signal `#FF3B1D` is reserved for focus, active states and the broken glyph. On paper, use it only for large type or graphics.
- Cyanotype artwork uses deep blue `#0A2A4A`, Prussian blue `#0F3D6E`, mid blue `#1F5FA8`, and paper white `#EDEFEA`. Coat `#D9E0A8` appears only during develop motion.
- Cyanotype colors are artwork only, never controls.

## Type

Anybody is the variable display face, Instrument Serif provides editorial emphasis, and JetBrains Mono is for short labels and interface annotations. Body copy stays in the display sans family at readable sizes. Mono is never used for paragraphs.

## Layout and surfaces

Use a 12-column editorial grid, 8px spacing rhythm, hairline rules, and sharp or notched corners. Limit bordered containers. Alternate ink, paper and cyanotype sections to create page rhythm. The “Where it runs” section may use one quiet, dotted globe as its sole illustration. Avoid orbital rings, star fields, glass effects, generic gradients and decorative UI boxes.

## Cyanotype plates

Plates are SVG and CSS linework on blue, with reusable grain, imperfect emulsion edges, white silhouettes and short plain-language captions. Keep grain static. Develop motion uses a small exposure sweep and opacity/transform reveals, pauses offscreen, and resolves to a complete static image under reduced motion.

The homepage's entire cyanotype board is the signature traveler. It begins as a compact blue field beside the hero, follows a scroll-drawn SVG route, then expands into the full second-screen product roadmap; the board itself is the destination, with no separate replacement card or letter glyph. An unnamed future station remains open space; it never implies a specific unannounced product or integration. Product cards keep their editorial grid layout. Major homepage sections rise over the previous surface as the user scrolls; this is scroll-linked and resolves to a static layout under reduced motion.

## Motion and interaction

Motion explains a product relationship or reveals content. Respect `prefers-reduced-motion`; keep every action available without animation. Interactive controls have visible focus, keyboard support and plain labels. Product details are dismissible with Escape and outside click, and update the `#products/<slug>` fragment.

## Components and accessibility

`Wordmark` is shared in the navigation, hero and footer. `LogoSlot` remains an empty replaceable slot. Use custom SVG glyphs rather than icon libraries. Keep semantic heading order, a skip link, AA contrast, accessible names and visible focus rings.

## Responsive behavior

Design mobile-first at 360px, then check 768px, 1440px and 1920px. Collapse the hero and product layouts to one column, simplify depth effects, and keep diagrams legible with captions and labels.
