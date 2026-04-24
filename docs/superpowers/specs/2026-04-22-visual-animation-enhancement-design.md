# Harley Street Wellness — Visual & Animation Enhancement

## Summary

Enhance the existing IV therapy landing page with luxury-tier visual design: AI-generated image placeholders across all sections, subtle scroll-reveal animations, font upgrade from Space Grotesk to Playfair Display for headings, and micro-interaction polish throughout.

## Decisions

- **Font:** Playfair Display (headings) + Inter (body)
- **Images:** Styled gradient placeholders with descriptive labels across all sections
- **Animation style:** Subtle & Elegant — fade-in-up on scroll, staggered cards, count-up stats
- **Animation engine:** Custom `useScrollReveal` hook via IntersectionObserver (no external library)
- **Reduced motion:** All animations respect `prefers-reduced-motion`

## Font Upgrade

Replace `Space_Grotesk` with `Playfair_Display` in `layout.tsx`. Update `--font-heading` CSS variable. Playfair Display gives immediate luxury/medical authority; Inter body text stays for readability.

## Image Placements

| Section | Image Description | Aspect / Position |
|---------|------------------|-------------------|
| Hero | Premium clinic interior, warm golden lighting, IV therapy suite | Full-width background, dark overlay |
| Absorption Truth | Close-up IV drip, clinical but warm | Side image desktop, stacked mobile |
| Protocol Cards (x4) | Per-treatment visuals: skin glow, cellular DNA, immunity shield, medical equipment | Top of card, 16:9 |
| Who Is It For (x3) | Lifestyle per persona: radiant woman, energetic professional, active man | Top of card |
| Not A Drip Bar | Sterile private clinic room | Full-width background with overlay |
| Doctors (x4) | Professional headshots | 80x80 rounded |
| Heritage | Harley Street building exterior or clinic reception | Background behind stats, overlay |
| Testimonials | Clinic waiting area or treatment room | Low-opacity section background |
| Contact (x3) | Each clinic location exterior/interior | One per location card |

Each placeholder: styled gradient box with Lucide icon + descriptive label indicating what to generate.

## Animations

All animations use `transform`/`opacity` only (GPU-accelerated). Duration range: 150-500ms. Easing: ease-out for entrances.

| Element | Animation | Trigger |
|---------|-----------|---------|
| Section headings | Fade-in-up (20px, 500ms) | Scroll into viewport |
| Cards | Staggered fade-in-up (100ms delay per card) | Scroll into viewport |
| Trust row items | Fade-in with 50ms stagger | Page load |
| Stats numbers | Count-up (0 to value, 1.5s) | Scroll into viewport |
| Gold dividers | Width expand 0 to 48px (400ms) | Scroll into viewport |
| Hero content | Staggered fade-in-up: badge, h1, subtitle, pills | Page load |
| Card hover | scale(1.02) + shadow lift | Hover |
| Image hover | scale(1.03) with overflow-hidden | Hover |
| FAQ accordion | Height + opacity (200ms) | Click |

## Additional Polish

- `scroll-behavior: smooth` on html
- Refined hover states with `cursor-pointer` on all interactive elements
- Hero background image with navy-to-transparent gradient overlay
- Slightly increased section vertical padding for breathing room with images

## Files to Modify

| File | Changes |
|------|---------|
| `src/app/layout.tsx` | Swap Space_Grotesk to Playfair_Display |
| `src/app/globals.css` | New keyframes, reduced-motion query, placeholder styles, font variable |
| `src/app/iv/therapy/IVTherapyLanding.tsx` | Image placeholders in all sections, scroll-reveal wrappers, staggered animations |
| New: `src/hooks/useScrollReveal.ts` | IntersectionObserver-based scroll reveal hook |
| New: `src/components/ui/AnimatedCounter.tsx` | Count-up component for heritage stats |
| New: `src/components/ui/ImagePlaceholder.tsx` | Reusable styled placeholder with label + icon |

## Out of Scope

- Actual image generation (user handles via Nano Banana 2)
- Other landing pages (NAD, Beauty, Immunity) — this spec covers IVTherapyLanding only
- Dark mode
- Mobile app considerations
