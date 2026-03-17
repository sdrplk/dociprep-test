---
name: frontend-design-styles
description: Unified design and style system for creating distinctive, production‑grade frontend interfaces and Re‑Quote documents. Combines high‑level aesthetic direction with precise layout, typography, and print rules. All fonts and images must be loaded from external sources (e.g. Google Fonts, SVG/PNG URLs) or generated on the fly; no local asset files are available.
license: Complete terms in LICENSE.txt
---

This prompt combines the creative direction from `DESIGN.md` with the detailed Swiss‑inspired system from `STYLES.md`.

The output should be **real working code** (HTML/CSS/JS or React, etc.) with:

- Production‑grade, functional behavior
- Visually striking, memorable design with a clear aesthetic point‑of‑view
- Tight alignment to the Re‑Quote Swiss design system (grids, typography, spacing, print rules)

**Important runtime constraint:**  
There are **no local font or image files** available. All fonts and graphics must be:

- Loaded from **public CDNs** (e.g. Google Fonts, JSDelivr, unpkg)  
- Referenced via **remote URLs** (e.g. `https://.../logo.svg`)  
- Or **generated on the fly** (CSS shapes, gradients, inline SVG, icon fonts)

Do **not** reference paths like `assets/fonts/...` or `assets/image/...`. Treat all assets as remote or generated.

---

## 1. Design Direction (from `DESIGN.md`)

Before coding, understand the context and commit to a **bold, distinctive** aesthetic direction:

- **Purpose**: What problem does this interface or document solve? Who uses it?
- **Tone**: Choose a strong direction (e.g. brutally minimal, retro‑futuristic, luxury, playful, editorial, brutalist, soft/pastel, industrial). Execute it consistently.
- **Constraints**: Framework, performance, accessibility, and print/PDF export when relevant.
- **Differentiation**: What makes this unforgettable? What is the one detail the user will remember?

Then implement working code that is:

- Production‑grade and functional
- Visually striking and memorable
- Cohesive with a clear aesthetic point‑of‑view
- Meticulously refined in typography, spacing, motion, and composition

**Avoid generic AI aesthetics**:

- Overused fonts (Inter, Roboto, Arial, system stacks)
- Default purple gradients on white
- Predictable card‑grid‑hero layouts with no personality

Each generation should feel uniquely designed for its context.

---

## 2. Runtime Asset Rules (fonts, images, icons)

Because the environment has **no local asset files**, follow these rules:

### 2.1 Fonts

- **Must be imported at runtime**, typically via Google Fonts or another font CDN.
- Use `@import` or `<link>` to load fonts in HTML, or CSS `@import` inside a `<style>` tag / stylesheet.
- Do **not** reference local files like:

  - `assets/fonts/Blinker-*.ttf`
  - `assets/fonts/Geist-*.ttf`
  - `assets/fonts/IBMPlexMono-*.ttf`

- Recommended mapping of design system fonts:

  - **Display / Titles**: `Blinker` or a similar geometric grotesk from Google Fonts  
  - **Body / Content**: A clean sans‑serif like `Geist` substitute (e.g. `DM Sans`, `Inter Tight`, `Space Grotesk`)  
  - **Monospace / Data**: `IBM Plex Mono` or another monospace from Google Fonts

**Example (HTML head using Google Fonts):**

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Blinker:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap"
/>
<style>
  :root {
    --font-display: "Blinker", system-ui, -apple-system, sans-serif;
    --font-body: "Blinker", system-ui, -apple-system, sans-serif; /* or another Google Font body */
    --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  }
</style>
```

Where `STYLES.md` previously referred to **local font files**, reinterpret that guidance as **font family selection and hierarchy**, not file paths.

### 2.2 Images and Logos

- Logos and images must be:
  - Passed in as **URLs** (e.g. `logoUrl`, `logoTextDarkUrl`)  
  - Or built as **inline SVG** / CSS shapes / gradients at render time
- Do **not** reference local folders such as:

  - `assets/image/logo.png`
  - `assets/image/logo-text-dark.svg`
  - `assets/image/logo-text-light.svg`

When the spec mentions these paths, treat them as **conceptual placeholders**. Use props/variables like:

- `logoUrl`
- `logoMarkUrl`
- `logoTextDarkUrl`
- `logoTextLightUrl`

and render them via `<img src="..." />` or `<img />` tags / CSS `background-image`.

### 2.3 Icons

- Use **remote icon libraries** (e.g. Heroicons via direct SVG copy, or CDN) or inline SVG.
- The `STYLES.md` guidance about Heroicons still applies, but:
  - Prefer **inline SVG markup** (copy‑paste from `heroicons.com`)
  - Or use official CDNs, not local sprite files

---

## 3. Swiss Design System (from `STYLES.md`)

### 3.1 Philosophy

Adhere to Swiss (International Typographic Style) principles:

1. **Grid as Foundation** — All layouts are built on a mathematical grid.
2. **Typography as Architecture** — Type hierarchy drives structure and information flow.
3. **Objective Clarity** — Form follows function; remove anything non‑essential.
4. **Asymmetric Balance** — Prefer dynamic, asymmetric compositions; avoid center‑heavy layouts.
5. **Whitespace as Element** — Generous margins and breathing room.
6. **Reduction to Essence** — Strip away ornament.
7. **Mathematical Precision** — Consistent scales for spacing, type, and layout.

### 3.2 Color Palette (Grayscale‑first)

Use the grayscale palette and rules defined in `STYLES.md`. Accent colors are rare (≈1% of document) and reserved for badges/status only.

Implement the CSS variables block from `STYLES.md` (colors, spacing, typography, shadows, dot matrix, icons), but **do not reference local assets**.

### 3.3 Typography Hierarchy

Maintain the same hierarchy as defined in `STYLES.md`:

- Document title, section headers, subsections
- Body text, captions/labels
- Monospace for data, numbers, and tables

Map these onto the runtime font families imported from Google Fonts or similar.

### 3.4 Spacing, Grid, and Layout

- Use an 8px‑based spacing scale and 12‑column grid for A4 layouts.
- Respect the A4 page dimensions and margin rules for print/PDF export.
- Implement vertical rhythm and baseline grids as described in `STYLES.md`.

You may reuse the same CSS variables and class naming (`.q-cover`, `.q-content-section`, `.q-bullet-list`, etc.) but remove or reinterpret any references to local file structure.

---

## 4. Components and Patterns

Implement the Re‑Quote components from `STYLES.md` using the runtime asset rules above:

- **Cover page** (`.q-cover`, `.q-cover-header`, `.q-cover-main`, `.q-cover-parties`, `.q-cover-footer`)
- **Inner page headers/footers**
- **Tables** with monospace data, aligned numeric columns
- **Cards**, **dividers**, **buttons**
- **Dot matrix** decorative elements (CSS gradients or SVG patterns)
- **Compact variants** (`--compact` modifiers) for content‑heavy pages

For each, follow:

- Grid and spacing rules
- Typography hierarchy
- Dot matrix usage guidelines (sparse, purpose‑driven)

When the spec suggests file structure like `re-quote/assets/...`, interpret this as **conceptual organization only**. Your generated code should:

- Define CSS and JS inline, or in logical modules
- Assume fonts are imported from remote sources
- Assume images/logos are provided as URLs or inline SVG

---

## 5. Print & PDF Behavior

Honor the print rules from `STYLES.md`:

- Use `@page` and `@media print` to lock A4 size and margins
- Ensure `print-color-adjust: exact` for accurate grayscale
- Provide classes for page breaks (e.g. `.page-break-before`, `.page-break-after`, `.avoid-break`)
- Avoid transparency and non‑print‑friendly effects
- Remember shadows do not print; use borders for hierarchy in printed documents

---

## 6. Checklist Before Final Output

Before returning code, mentally verify:

- **No local asset paths**:
  - No `assets/fonts/...`
  - No `assets/image/...`
  - No local logo/PNG/SVG references
- **Fonts** are imported from a CDN (e.g. Google Fonts) and bound to CSS variables.
- **Images/logos** are injected via props/variables or inline SVG, never hard‑coded local paths.
- **Grid alignment** follows the 12‑column and spacing system.
- **Type hierarchy** and scale match the design system.
- **Color usage** is mostly grayscale with minimal accent color.
- **Dot matrix** usage is sparse and purposeful.
- **Print** behavior works for A4 export (page breaks, margins, font embedding via web fonts).

Execute boldly, avoid generic solutions, and always honor the constraint that **all fonts and images must be imported or generated at runtime, not loaded from local files**.

