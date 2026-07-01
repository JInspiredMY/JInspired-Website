# J. Inspired Website — Design System
**Document ID:** WEB-DS-001
**Version:** 1.0
**Status:** Approved — Production
**Phase:** Phase 1 — Market Validation (Non-AI)
**Owner:** Daryl Chan, Founder
**Created:** July 2026
**Last Updated:** July 2026
**Repository:** JInspiredMY/JInspired-Website
**Source Authority:** J. Inspired Master Brand Guide v2.0 (2026)
**Reference:** BA005 Master Terminology v1.0

---

## CHANGE LOG

| Version | Date | Author | Change Description |
|---------|------|--------|--------------------|
| 1.0 | July 2026 | Daryl Chan | Initial release — Phase 1 design system documented |

---

## SECTION 1 — BRAND COLOUR SYSTEM

### Primary Brand Colours

| Token | Hex | Brand Name | Usage |
|-------|-----|-----------|-------|
| --brand-green | #1B4332 | Forest Green | Primary buttons, accents, borders, CTAs |
| --brand-gold | #B7922A | Warm Gold | Eyebrow text, highlights, accents |
| --brand-charcoal | #2D2D2D | Charcoal | Hero backgrounds, dark sections, headings |
| --brand-cream | #FAF7F2 | Warm Cream | Section backgrounds, card backgrounds |
| --brand-white | #FFFFFF | White | Card backgrounds, text on dark |

### CSS Declaration — src/app/globals.css

    :root {
      --brand-green:    #1B4332;
      --brand-gold:     #B7922A;
      --brand-charcoal: #2D2D2D;
      --brand-cream:    #FAF7F2;
      --brand-white:    #FFFFFF;
    }

### Pillar Badge Colours

| Pillar | Background | Text | Class |
|--------|-----------|------|-------|
| Wellness and Health | #d1fae5 | #065f46 | .badge-wellness |
| Education | #dbeafe | #1e40af | .badge-education |
| Property | #fef3c7 | #92400e | .badge-property |

### Functional Colours

| Purpose | Hex |
|---------|-----|
| WhatsApp Green | #25D366 |
| WhatsApp Hover | #1da851 |
| Body text | #4b5563 |
| Muted text | #6b7280 |
| Light muted | #9ca3af |
| Border light | #e5e7eb |
| Border lighter | #f3f4f6 |
| Primary button hover | #153726 |

---

## SECTION 2 — TYPOGRAPHY

### Font Stack

| Type | Font | Fallback | Usage |
|------|------|---------|-------|
| Serif display | Georgia | Times New Roman, serif | All headings and hero text |
| Sans-serif body | System default | -apple-system, sans-serif | Body text and UI labels |

No custom web fonts are loaded in Phase 1. System fonts are used for performance.

### Type Scale

| Element | Size | Weight | Line Height | Colour |
|---------|------|--------|-------------|--------|
| Hero headline | clamp(2rem, 5vw, 3.5rem) | 700 | 1.15 | white |
| Page hero headline | clamp(1.75rem, 4vw, 3rem) | 700 | 1.2 | white |
| Section heading h2 | clamp(1.75rem, 3vw, 2.5rem) | 700 | 1.3 | var(--brand-charcoal) |
| Card heading h3 | 1.125rem to 1.375rem | — | — | var(--brand-charcoal) |
| Body text | 1rem | 400 | 1.7 | #4b5563 |
| Small body | 0.9375rem | 400 | 1.65 | #6b7280 |
| Caption and label | 0.875rem | 400 to 600 | — | #6b7280 |
| Eyebrow | 0.875rem | 600 | — | var(--brand-gold) |
| Badge | 0.75rem | 700 | — | per badge type |
| Meta and location | 0.8125rem | 400 | — | #9ca3af |
| Step number | 3rem | 700 | 1 | var(--brand-green) at 30% opacity |

### Eyebrow Text Rules
- Font: system sans-serif
- Size: 0.875rem
- Weight: 600
- Letter spacing: 0.15em
- Text transform: uppercase
- Colour on dark bg: var(--brand-gold)
- Colour on light bg: #6b7280

---

## SECTION 3 — SPACING SYSTEM

### Section Padding

| Element | Top | Bottom |
|---------|-----|--------|
| Homepage hero | 100px | 80px |
| Inner page hero | 80px | 70px |
| Standard sections | 80px | 80px |
| CTA strip | 80px | 80px |
| Dense sections | 60px | 80px |

### Container

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }

### Grid Gaps

| Grid Type | Gap |
|-----------|-----|
| Cards standard | 1.5rem |
| Profile and category grids | 1rem to 1.25rem |
| Section content | 2rem to 3rem |
| Steps grid | 2rem |

---

## SECTION 4 — COMPONENT LIBRARY

### Buttons

Primary Button — .btn-primary
  Background: var(--brand-green)
  Colour: white
  Padding: 0.875rem 2rem
  Border-radius: 4px
  Font-weight: 600
  Hover: background #153726
  Usage: Primary CTAs on all pages

Secondary Button — .btn-secondary
  Background: transparent
  Colour: white
  Border: 2px solid white
  Hover: background white, colour charcoal
  Usage: Secondary CTAs on dark hero sections

Outline Button — .btn-outline
  Background: transparent
  Colour: var(--brand-green)
  Border: 2px solid var(--brand-green)
  Hover: background green, colour white
  Usage: Secondary CTAs on light sections

WhatsApp Button — .btn-whatsapp
  Background: #25D366
  Colour: white
  Padding: 1rem 2.5rem
  Font-weight: 700
  Hover: background #1da851
  Usage: WhatsApp CTA strips

White Outline Button — .btn-outline-white
  Background: transparent
  Colour: white
  Border: 2px solid white
  Hover: background white, colour green
  Usage: Secondary button on green CTA strips

### Cards

Experience Card — .experience-card
  Background: white
  Border: 1px solid #e5e7eb
  Border-radius: 8px
  Box-shadow on hover
  Colour badge at top

Pillar Card — .pillar-card
  Background: white
  Border-radius: 8px
  Border-top: 4px solid var(--brand-green)
  Text centred
  Hover: translateY(-4px) and box shadow

Destination Card Dark — .destination-card
  Background: rgba(255,255,255,0.05)
  Border: rgba(255,255,255,0.1)
  Used on dark charcoal backgrounds
  Heading colour: var(--brand-gold)

### Badges

    .badge-wellness  { background: #d1fae5; color: #065f46; }
    .badge-education { background: #dbeafe; color: #1e40af; }
    .badge-property  { background: #fef3c7; color: #92400e; }

All badges: padding 0.375rem 1rem, font-size 0.75rem, font-weight 700, uppercase, letter-spacing 0.1em

### Section Header — .section-header
  Text-align: centre
  Margin-bottom: 3rem
  h2: Georgia serif, clamp(1.75rem 3vw 2.5rem), var(--brand-charcoal)
  p: #6b7280, 1.0625rem, max-width 560px, centred

### Page Hero — .page-hero
  Background: var(--brand-charcoal)
  Colour: white
  Padding: 80px 0 70px
  Text-align: centre
  Used on all inner pages

### CTA Strip — .cta-strip
  Background: var(--brand-green)
  Padding: 80px 0
  Used on all pages as primary conversion section

---

## SECTION 5 — SECTION BACKGROUND RHYTHM

Standard alternating backgrounds for visual rhythm:

| Section | Background |
|---------|-----------|
| Hero | var(--brand-charcoal) dark |
| First content | var(--brand-cream) warm |
| Second content | white clean |
| Destination strip | var(--brand-charcoal) dark |
| Process section | var(--brand-cream) warm |
| CTA strip | var(--brand-green) branded |
| Final section | white clean |

---

## SECTION 6 — GRID SYSTEMS

All grids use CSS auto-fit with minmax() for responsive behaviour without media queries.

| Grid | CSS Pattern | Responsive Behaviour |
|------|------------|---------------------|
| Pillars 4-up | repeat(auto-fit, minmax(220px, 1fr)) | 4 col to 2 col to 1 col |
| Experiences 4-up | repeat(auto-fit, minmax(280px, 1fr)) | 4 to 2 to 1 |
| Benefits 3-up | repeat(auto-fit, minmax(280px, 1fr)) | 3 to 2 to 1 |
| Destinations 6-up | repeat(auto-fit, minmax(200px, 1fr)) | 6 to 3 to 2 to 1 |
| Steps 3-up | repeat(auto-fit, minmax(240px, 1fr)) | 3 to 1 |

One explicit breakpoint used at 768px:
  .about-mission-grid, .exp-detail-grid, .dest-detail-grid, .contact-grid
  All collapse to single column at max-width 768px

---

## SECTION 7 — EMOJI ICON SYSTEM

Phase 1 uses emoji as lightweight icons. No icon library is loaded.

| Emoji | Usage |
|-------|-------|
| 🌿 | Heal and Wellness pillar |
| 📚 | Learn and Education pillar |
| 🏡 | Live and Property pillar |
| 🌴 | Experience and Eco pillar |
| 📍 | Location labels |
| 💬 | WhatsApp CTA |
| 🌍 | International reach |
| 🏥 | Healthcare |
| 🎓 | Education |
| 🏠 | Property |
| 🚌 | Tour Operators |
| 🏨 | Accommodation |

---

## SECTION 8 — FLOATING WHATSAPP BUTTON

Appears on every page, fixed bottom-right.
Size: 56px by 56px circle
Background: #25D366
Position: fixed, bottom 24px, right 24px, z-index 50
Opens WhatsApp in new tab with pre-filled message
Number: +60123700348

---

## SECTION 9 — BRAND USAGE RULES ON WEBSITE

### Brand Name Rules — per BA005 Terminology v1.0

| Form | Status |
|------|--------|
| J. Inspired | Always use |
| J Inspired | Never — missing full stop |
| JInspired | Never — except GitHub org name |
| J.Inspired | Never — missing space |

### Phase 1 Descriptor Rules

Phase 1 website uses non-AI descriptors only.

Approved Phase 1 descriptor: Curating Transformational Travel Experiences
Approved Phase 1 sub-label: Malaysia Inbound Travel Curator

The AI-powered positioning statement is reserved for Phase 4 implementation only.

### Navigation Labels

| Page | Nav Label |
|------|-----------|
| /experiences | Experiences |
| /destinations | Destinations |
| /marketplace | Marketplace |
| /blog | Blog |
| /about | About |
| /contact | Talk to Us (button) |

### Pillar Display Names on Website

| Canonical Name | Website Display Name |
|----------------|---------------------|
| Health and Wellness Tourism | Health and Wellness |
| Education Mobility | Education and Experiential Learning |
| Property and Lifestyle Exploration | Property and Lifestyle Discovery |
| Eco Tourism and Curated Experiences | Eco and Cultural Tourism |

---

## DOCUMENT GOVERNANCE

Review Frequency: On significant design changes or brand guide updates
Next Review: After SEO implementation
Approved By: Daryl Chan, Founder
Source of Truth: This document plus Brand Guide v2.0 plus BA005 Terminology
Repository Location: JInspiredMY/JInspired-Website/docs/DESIGN_SYSTEM_v1.0.md

WEB-DS-001 v1.0 | July 2026 | Phase 1 Non-AI | GitHub SSOT
© J. Inspired. Curating Transformational Travel Experiences.
