# Liquid Glass Implementation Plan

This document is the working plan for future Liquid Glass requests in this portfolio. When Sohail asks for a glass treatment on a named tile or component, read this plan first, scope the work to that component, and follow the implementation and verification steps below. Do not apply glass to every card by default.

## 1. Reference review

The primary technical reference is Kube's [Liquid Glass in the Browser: Refraction with CSS and SVG](https://kube.io/blog/liquid-glass-css-svg/), published September 4, 2025. Apple's [Liquid Glass overview](https://developer.apple.com/documentation/technologyoverviews/liquid-glass) and [Materials guidance](https://developer.apple.com/design/human-interface-guidelines/materials) provide the product and accessibility principles.

### Kube article: technical findings

- The effect is a web approximation using refraction, SVG displacement maps, and specular highlights; it does not claim pixel-perfect parity with Apple's platform material.
- The article models a constrained optical scene: air at refractive index 1, glass near 1.5, one refraction, a flat background plane, and no perspective. It compares convex circle, convex squircle, concave, and lip surface profiles. The squircle profile softens the transition from the curved bezel to the flat center.
- A displacement map encodes the pixel offset as color. Red controls horizontal displacement and green controls vertical displacement. Channel value 128 is neutral; `feDisplacementMap` `scale` controls the maximum displacement in pixels.
- Refraction and specular lighting are separate image inputs in the article's final filter pipeline. The highlight is blended over the refracted backdrop.
- Its demo reports SVG filters used as `backdrop-filter` as Chrome-only. Firefox and Safari need a deliberate CSS fallback; a syntactically accepted property is not proof that live SVG backdrop refraction is supported.
- Filter image dimensions must fit the target element. Dynamic size changes can require recalculating the map and are costly; keep map generation out of React render and avoid resizing it continuously during scroll.

### Apple guidance: experience findings

- Treat glass as a distinct, floating functional layer for navigation and controls so content can pass beneath it.
- Let content show through while keeping labels and controls legible. Use the clear treatment selectively over visually rich content; choose a more opaque fallback when contrast needs help.
- Avoid stacking glass treatments on many content cards. Keep the effect focused on the most important functional surfaces.
- Adapt for reduced transparency and reduced motion settings, and test across sizes and accessibility settings.

Apple documents native framework materials and APIs, not a CSS/SVG recipe. This project will build a browser approximation and describe it as such.

## 2. Current implementation baseline

The Navbar uses a hidden inline SVG filter, a size-aware canvas displacement map, a clear backdrop treatment, a masked gradient edge, and a subtle material adjustment after scrolling starts. `src/utils/liquidGlassMap.js` holds the pure rounded-pill map math and browser-side PNG encoding; a `ResizeObserver` rebuilds the map only when the Navbar dimensions change. The sliding navigation indicator has been removed. This profile is designed for the Navbar capsule, not a general rounded-rectangle optical solution.

Future work should refine the existing implementation incrementally. Preserve the current mobile menu, theme control, link destinations, focus behavior, reduced-transparency fallback, and existing test coverage unless a request explicitly changes them.

## 3. Optical design and rendering model

### 3.1 Separate the layers

Each glass surface should use three intentionally restrained layers:

1. **Backdrop refraction:** a bounded SVG displacement filter applied only to the requested surface.
2. **Material tint and edge:** a low-opacity adaptive light/dark fill, a one-pixel border, and a soft ambient shadow. Avoid broad white inset shadows that resemble plastic.
3. **Specular rim:** a separate, low-opacity highlight image or CSS meniscus layer. Keep it at the physical edge and avoid rainbow gradients or thick opaque bands.

Foreground text and controls remain ordinary crisp DOM content above the filtered backdrop. Do not apply `filter` to the foreground children.

### 3.2 Geometry and displacement maps

- Use a convex squircle-like bezel profile with a flat neutral center and a smooth edge transition. Avoid random `feTurbulence` for a precise optical surface.
- For each pixel in a map, calculate a 2D displacement vector from the target shape’s edge distance, local surface normal, refractive indices, and chosen glass thickness. Use a one-refraction approximation unless the requested design needs a more complex profile.
- Encode normalized X and Y displacement into R and G around neutral value 128; keep map alpha opaque. Verify the center encodes neutral displacement and the edge vectors point inward for a convex lens.
- Use a dedicated capsule profile for the Navbar. For rectangular Bento tiles, calculate rounded corners and straight edges in two dimensions; do not stretch a top-to-bottom capsule gradient over a card and call it physically equivalent.
- Use separate displacement profiles for distinct shapes such as a pill, rounded rectangle, circular control, or concave slider lip. Keep the profile name and target dimensions explicit.
- Generate a separate specular map from the surface normals and a fixed light direction. Blend that map over the refracted result at low opacity. Do not rely on opaque CSS shadows to simulate refraction.

### 3.3 Size, performance, and lifecycle

- Generate or load maps once per shape/size bucket and cache them. Never compute map pixels in a component render or on each animation frame.
- Match the SVG `feImage` region and filter region to the target surface. Account for the element’s actual size, pixel ratio, and rounded clipping so displacement does not paint beyond the border.
- If a surface is resizable, use `ResizeObserver` to detect meaningful dimension changes, debounce recalculation, and reuse cached maps. Avoid observing scroll position for map regeneration.
- Keep live backdrop filters limited to compact, high-priority controls. Profile scroll performance with several surfaces before allowing multiple large Bento cards to use the effect.
- Prefer animating a filter's `scale` or opacity for a restrained state transition rather than rebuilding a displacement image during interaction.

## 4. Proposed code organization

Keep optical math independent from React and visual composition:

```text
src/
  components/
    GlassSurface.jsx             # Optional reusable wrapper, only when multiple approved uses exist
    Navbar.jsx                   # Navbar structure and accessible controls
  utils/
    liquidGlassGeometry.js       # Pure shape profiles, normals, and refraction vectors
    liquidGlassMap.js            # Map encoding, sizing, and cache
  styles/
    glass.css                    # Tint, border, clipping, fallback, and rim appearance
  test/
    liquidGlassGeometry.test.js  # Neutral center, symmetry, direction, and finite values
    GlassSurface.test.jsx        # Surface semantics and fallback class/structure
    Navbar.test.jsx              # Navigation behavior and glass definitions
```

The Navbar now uses the pure geometry and map utility. Add `GlassSurface.jsx` or additional shape profiles only when a specific request needs more than the Navbar effect. A one-off tile should use the smallest implementation that satisfies its requested appearance; avoid premature generalization.

SVG filter IDs must be unique in the document. Keep definitions hidden from assistive technology, and use meaningful names tied to the profile (`glass-nav-capsule`, `glass-tile-rounded`) if multiple profiles are introduced.

## 5. Browser, accessibility, and visual fallback

- **Chromium / Windows Chrome and Edge:** primary target for live SVG `backdrop-filter` refraction, subject to manual visual and performance checks.
- **Firefox and Safari:** provide a legible CSS fallback using restrained translucency, a subtle blur or saturation adjustment, a hairline border, and ambient shadow. Do not imply that the live displacement layer works when it does not.
- Keep the mobile capsule layout compact and do not let filter layers alter its hit targets or clip the dropdown menu.
- Preserve semantic `header`, `nav`, links, accessible menu state, keyboard operation, focus-visible outlines, and the theme toggle.
- Keep high-contrast foreground colors. If content beneath a clear surface makes a label hard to read, tune the surface tint or place a small, restrained backing behind the label before increasing blur across the whole surface.
- Under `prefers-reduced-transparency: reduce`, disable the backdrop filter and rim layers and use an opaque theme surface. Under `prefers-reduced-motion: reduce`, remove nonessential transitions.
- Keep the hidden data-URI map compatible with the project CSP (`img-src 'self' data:`); add no remote map assets or secrets.

## 6. Per-request implementation workflow

When a new glass request arrives:

1. Read this plan and inspect the named component, its styles, theme tokens, responsive rules, and current worktree before editing.
2. Confirm the requested surface shape (capsule, rounded tile, circle, or another shape), target viewport, and whether live refraction is required. Do not alter unrelated tiles.
3. Select or define the optical profile. Check neutral center values, edge displacement direction, map dimensions, and clipping before styling highlights.
4. Implement the smallest scoped change. Keep behavior, content, semantics, and layout independent from the optical filter.
5. Add or update focused tests for geometry and DOM behavior. Do not treat jsdom tests as proof of visual browser support.
6. Run `npm run lint`, `npm test`, and `npm run build` when implementation is requested. Fix every failure before reporting.
7. Manually inspect the named surface in Windows Chrome and Edge at desktop and mobile sizes. Check static content, high-contrast text passing beneath the surface, scrolling, clipped corners, theme modes, open menus, reduced transparency, and performance. Inspect Firefox/Safari fallback when available.
8. Report what changed, browser limitations observed, check results, and whether a manual browser review was possible. Do not commit or push unless asked.

## 7. Milestones for future implementation

These milestones are executed only for the specific component or tile the user requests.

1. **Scope and reference:** identify the target component, shape, visual goal, browser targets, and acceptance checks.
2. **Optical profile:** implement or select the normalized displacement and specular maps for that shape; add pure tests for vector/map properties.
3. **Component integration:** attach the filter and subtle material styling only to the named UI surface; preserve layout and interaction behavior.
4. **Fallback and accessibility:** implement browser fallback, reduced-transparency handling, text contrast, clipping, and keyboard/touch checks.
5. **Verification and review:** lint, tests, production build, and manual Chromium visual/performance review; summarize results and wait for the next requested component.

## 8. Reference links

- [Kube: Liquid Glass in the Browser - Refraction with CSS and SVG](https://kube.io/blog/liquid-glass-css-svg/)
- [Apple: Liquid Glass overview](https://developer.apple.com/documentation/technologyoverviews/liquid-glass)
- [Apple Human Interface Guidelines: Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
