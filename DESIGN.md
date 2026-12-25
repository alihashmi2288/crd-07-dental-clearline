# Clearline Dental — Design System (`DESIGN.md`)

> Single source of truth for **Clearline Dental** (Cosmetic, Implant & Family Dentistry Studio — Back Bay, Boston, MA).
> Concept & Build by **Creative Realm Designs**.

---

## 1. Discovery Context

- **Artifact Type:** Marketing & patient-booking showcase website for a modern boutique dental clinic.
- **Audience:** Boston professionals, adults, and families seeking transparent, unhurried, high-trust cosmetic, implant, orthodontic, and preventive dental care.
- **Primary Action:** `Book Appointment` (opens interactive appointment request modal with treatment, clinician, date/time preference, and instant client-side confirmation state).
- **Brand Adjectives:** Calm · Clinical · Warm · Unhurried · Architectural.
- **3-Word Aesthetic Essence:** *Pearl Architectural Dentistry.*
- **Positioning:** Serene, photography-first clinical studio — borrowing Apple's calm surface-shift rhythm and Cal.com's embedded scheduling artifact clarity, without sterile hospital coldness or generic SaaS tropes.

---

## 2. Committed Aesthetic & Signature Move

- **Surface Alternation:** Full-bleed bands alternate between Pearl Canvas (`#FAFBFC`), Pure White (`#FFFFFF`), and Cool Mist (`#F1F5F7`) so the surface change itself acts as the section divider. Only the closing Contact/Footer band inverts to Deep Harbor Navy-Slate (`#0F1B26`) to ground the page.
- **No Decorative Gradients / AI Slop:** Zero purple/indigo/violet gradients, zero glowing orbs, zero neon accents, zero bouncing animations. Depth comes strictly from architectural spacing, crisp photography, subtle surface shifts, and single-pixel hairlines.
- **Signature Move:** A tactile **Before / After Smile Philosophy Comparison Slider** (accessible drag/keyboard range control revealing natural restorative shade & symmetry improvements) paired with a calm **Category-Filtered Treatment Explorer** and an instant **Book Appointment Modal** wired from every clinician card, treatment card, and CTA.

---

## 3. Typography System

Loaded via `next/font/google` in `src/app/[locale]/layout.tsx`:

- **Display / Editorial Serif:** `Fraunces` (optical sizing, soft curves, weights `400`, `500`, `600`) — conveys warmth, craft, and quiet clinical authority.
- **Body / UI Sans:** `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700`) — open geometric apertures for calm readability and crisp scheduling interfaces.
- **Numeric Style:** `tabular-nums` on clinic hours, appointment slots, fee guidance, ratings, and phone numbers.

| Token | Font | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | Fraunces | `clamp(2.5rem, 5vw, 4.125rem)` | 400 | 1.04 | `-0.03em` | Hero H1 |
| `display-lg` | Fraunces | `clamp(1.95rem, 3.4vw, 2.85rem)` | 400 | 1.10 | `-0.025em` | Section H2 |
| `display-md` | Fraunces | `clamp(1.5rem, 2.2vw, 1.875rem)` | 400 | 1.18 | `-0.02em` | Feature / Modal H3 |
| `title-md` | Plus Jakarta Sans | `1.125rem` (18px) | 600 | 1.35 | `-0.01em` | Treatment & clinician titles |
| `body-lg` | Plus Jakarta Sans | `1.0625rem` (17px) | 400 | 1.60 | `0` | Hero lead, editorial copy |
| `body-md` | Plus Jakarta Sans | `0.9375rem` (15px) | 400 | 1.60 | `0` | Default paragraph text |
| `body-sm` | Plus Jakarta Sans | `0.875rem` (14px) | 400 | 1.50 | `0` | Secondary cards, FAQ answers |
| `button` | Plus Jakarta Sans | `0.875rem` (14px) | 600 | 1.00 | `0` | CTAs, pill tabs |
| `caption` | Plus Jakarta Sans | `0.75rem` (12px) | 500 | 1.40 | `0.01em` | Metadata, badges, legal |

---

## 4. Color System (OKLCH-Authored + Hex Fallbacks)

Distribution follows ~60% pearl/white neutrals, ~30% architectural mist & deep navy-slate structure, ~10% mineral-teal primary accent.

| Role | Token | Hex | OKLCH | Contrast Note |
| :--- | :--- | :--- | :--- | :--- |
| Canvas (bg) | `--color-canvas` | `#FAFBFC` | `oklch(0.985 0.003 240)` | Default page background |
| Surface | `--color-surface` | `#FFFFFF` | `oklch(1 0 0)` | Elevated cards, header, modal |
| Surface Tint | `--color-surface-tint` | `#F1F5F7` | `oklch(0.966 0.007 230)` | Alternating bands, tab track |
| Surface Dark | `--color-surface-dark` | `#0F1B26` | `oklch(0.215 0.030 245)` | Footer & contrast band |
| Surface Dark Elevated | `--color-surface-dark-elevated` | `#162635` | `oklch(0.265 0.035 245)` | Dark-band interactive cards |
| Ink (fg) | `--color-ink` | `#12202E` | `oklch(0.238 0.035 245)` | ~16.2:1 on `#FAFBFC` |
| Ink Secondary | `--color-ink-secondary` | `#435465` | `oklch(0.435 0.032 245)` | ~7.5:1 on `#FAFBFC` |
| Ink Muted | `--color-ink-muted` | `#637486` | `oklch(0.550 0.030 245)` | ~4.6:1 on `#FFFFFF` |
| Border | `--color-border` | `#E2E8EE` | `oklch(0.922 0.010 240)` | Hairline structural rule |
| Border Strong | `--color-border-strong` | `#C7D3DE` | `oklch(0.855 0.018 240)` | Active/hover neutral border |
| Primary Accent | `--color-primary` | `#1B7A78` | `oklch(0.525 0.088 188)` | **5.05:1** with `#FFFFFF` text |
| Primary Hover | `--color-primary-hover` | `#156362` | `oklch(0.455 0.080 188)` | Pressed/hover primary button |
| Primary Soft | `--color-primary-soft` | `#E7F3F2` | `oklch(0.950 0.018 185)` | Active pill tint, icon badge |
| Primary Ink | `--color-primary-ink` | `#105352` | `oklch(0.395 0.070 188)` | Text on `#E7F3F2` (~8.1:1) |
| Glacier Blue (Secondary) | `--color-ocean` | `#0E6BA8` | `oklch(0.505 0.120 245)` | Diagnostic/imaging accent |
| Success | `--color-success` | `#166534` | `oklch(0.445 0.115 148)` | Confirmation states |
| Warning | `--color-warning` | `#92400E` | `oklch(0.470 0.125 58)` | Advisory notices |
| Error | `--color-error` | `#B91C1C` | `oklch(0.485 0.180 27)` | Inline form validation |

---

## 5. Spacing, Shape & Elevation

- **Base Unit:** `4px` (`8px` structural rhythm).
- **Container Max Width:** `1200px` centered with `px-5 sm:px-8`.
- **Section Vertical Padding:** `py-20 lg:py-28` (generous editorial breath).
- **Border Radius (two tiers + pill):**
  - `--radius-card: 16px` — cards, photography frames, modal panel.
  - `--radius-control: 10px` — form inputs, secondary buttons, accordion rows.
  - `--radius-pill: 9999px` — primary CTAs, category filter tabs, agency demo pill.
- **Shadow Philosophy:** Cards at rest are flat with `1px solid #E2E8EE` hairline borders. Soft ambient shadow (`0 16px 40px -16px rgba(18, 32, 46, 0.10)`) is reserved for floating surfaces only (sticky scrolled header, hero visual pedestal, booking modal, fixed demo badge).

---

## 6. Craft Layer Decisions

- **Layout:** Asymmetric 7/5 hero (calm serif headline + actions left, sunlit studio photograph with embedded compact availability strip right), 3-column filterable treatment grid, 2-column philosophy & interactive before/after comparison slider, 3-column clinician portraits, quiet editorial testimonial band, 2-column Boston location/hours + inline quick-booking card, single-column FAQ accordion, deep navy-slate footer.
- **Components & States:** Every button, tab, input, accordion trigger, and modal control implements `default`, `hover`, `active` (`scale-[0.98]`), `focus-visible` (`2px solid #1B7A78` offset `2px`), `disabled`, and `selected`/`error` states.
- **Motion:** Transitions stay `160–280ms` using `cubic-bezier(0.22, 1, 0.36, 1)` on `transform` and `opacity` only. Wrapped in `prefers-reduced-motion: reduce` safety rules.
- **Iconography:** Unified custom single-stroke SVG icon set (`1.5px` stroke width, rounded linecaps/joins, 24×24 viewBox) inside `src/components/Icons.tsx`.
- **Imagery:** Bespoke editorial studio photography generated specifically for Clearline Dental (sunlit Back Bay studio lounge, 3D imaging suite, three clinician portraits). Zero stock tooth clip-art.
- **Accessibility (WCAG 2.2 AA):** Semantic landmarks (`header`, `main`, `section`, `footer`), skip-to-content link, `aria-expanded` on FAQ accordion, `role="dialog"` + `aria-modal="true"` + Escape-to-close on booking modal, explicit `<label>` elements on all form fields, accessible range slider for before/after comparison, 44px+ primary touch targets, and color-independent confirmation states.

---

## 7. Agency Attribution

- **Footer Credit:** `Concept & Build by Creative Realm Designs · Customizable Template`
- **Fixed Bottom-Right Pill:** `Customizable Demo · Creative Realm Designs` (subtle, non-intrusive, high-contrast pearl/slate pill with hairline border, `rounded-full`).

---

## 8. Slop Audit & Changelog

- **v1.0.0 (2026-12-24):** Initial `DESIGN.md` authored for Clearline Dental (Boston, MA).
  - Checked against banned defaults: no Inter/Roboto primary face, no purple/indigo gradients, no glassmorphism blur soup, no glowing orbs, no all-caps tracked eyebrows on every block, no leftover boilerplate branding.
  - Bare-structure check: hero + embedded studio availability card -> filterable treatments -> interactive smile philosophy comparison -> technology suite -> clinician team -> patient stories -> hours/location & inline booking -> FAQ -> navy-slate footer. Clear domain authenticity for a boutique Boston dental studio.
