# J. Inspired Website — Technical Architecture
**Document ID:** WEB-TECH-001
**Version:** 1.0
**Status:** Approved — Production
**Phase:** Phase 1 — Market Validation (Non-AI)
**Owner:** Daryl Chan, Founder
**Created:** July 2026
**Last Updated:** July 2026
**Repository:** JInspiredMY/JInspired-Website
**AI Implementation:** NONE — Phase 1 is strictly non-AI

---

## CHANGE LOG

| Version | Date | Author | Change Description |
|---------|------|--------|--------------------|
| 1.0 | July 2026 | Daryl Chan | Initial release — Phase 1 website build complete |

---

## SECTION 1 — TECHNOLOGY STACK

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| Framework | Next.js | 16.2.9 | Full-stack React framework |
| Language | TypeScript | Latest | Type-safe development |
| Styling | Tailwind CSS | v4 | Utility-first CSS |
| Bundler | Turbopack | Built-in | Fast development bundling |
| Router | Next.js App Router | Built-in | File-based routing |

### Packages Installed

| Package | Purpose |
|---------|---------|
| gray-matter | Markdown frontmatter parsing |
| next-mdx-remote | MDX content rendering |
| @tailwindcss/typography | Prose typography styles |

### External Services

| Service | Purpose | Cost |
|---------|---------|------|
| Vercel | Hosting and deployment | Free Hobby plan |
| Formspree | Contact and partner forms | Free tier |
| WhatsApp Business | Lead capture and enquiry | Free |
| GitHub | Source control and SSOT | Free |

### Domains

| Domain | Purpose | Status |
|--------|---------|--------|
| journeyinspired.travel | Primary consumer platform | Live |
| www.journeyinspired.travel | Canonical www redirect | Live |
| journeyinspired.group | Corporate and partner hub | Future Phase |
| journeycurated.com | SEO content layer | Future Phase |

---

## SECTION 2 — REPOSITORY

**Organisation:** JInspiredMY
**Repository:** JInspired-Website
**URL:** github.com/JInspiredMY/JInspired-Website
**Default Branch:** main
**Visibility:** Public
**Deployment:** Auto-deploy on every push to main via Vercel

**Local development path:** ~/Projects/JInspired/journeyinspired-travel/

### Folder Structure

    journeyinspired-travel/
    src/app/
      page.tsx                                    Homepage
      layout.tsx                                  Root layout with Header and Footer
      globals.css                                 Global styles and CSS tokens
      favicon.ico
      about/page.tsx                              About page
      contact/page.tsx                            Contact page with Formspree form
      experiences/
        page.tsx                                  Experiences index
        W001-langkawi-wellness-retreat/page.tsx   W001 product page
        W002-penang-health-screening/page.tsx     W002 product page
        E001-kl-university-discovery/page.tsx     E001 product page
        P001-kl-property-discovery/page.tsx       P001 product page
      destinations/
        page.tsx                                  Destinations index
        kuala-lumpur/page.tsx
        penang/page.tsx
        langkawi/page.tsx
        sabah/page.tsx
        sarawak/page.tsx
        cameron-highlands/page.tsx
      partners/
        page.tsx                                  Partners overview
        join/page.tsx                             Partner application form
      components/
        Header.tsx                                Site header and navigation
        Footer.tsx                                Site footer
        WhatsAppButton.tsx                        Floating WhatsApp button

---

## SECTION 3 — PAGE INVENTORY

Phase 1 — 17 pages live as of July 2026

| URL | Title | Status |
|-----|-------|--------|
| / | Homepage | Live |
| /about | About | Live |
| /experiences | Experiences Index | Live |
| /experiences/W001-langkawi-wellness-retreat | W001 Langkawi Wellness Retreat | Live |
| /experiences/W002-penang-health-screening | W002 Penang Health Screening | Live |
| /experiences/E001-kl-university-discovery | E001 KL University Discovery | Live |
| /experiences/P001-kl-property-discovery | P001 KL Property Discovery | Live |
| /destinations | Destinations Index | Live |
| /destinations/kuala-lumpur | Kuala Lumpur | Live |
| /destinations/penang | Penang | Live |
| /destinations/langkawi | Langkawi | Live |
| /destinations/sabah | Sabah | Live |
| /destinations/sarawak | Sarawak | Live |
| /destinations/cameron-highlands | Cameron Highlands | Live |
| /contact | Contact | Live |
| /partners | Partners | Live |
| /partners/join | Partner Application | Live |

### Pages Planned — Phase 1 Remaining

| URL | Purpose | Priority |
|-----|---------|---------|
| /blog | Blog index for SEO content | High |
| /blog/[slug] | Individual blog post pages | High |
| /marketplace | Marketplace placeholder | Medium |
| /sitemap.xml | Auto-generated sitemap | High |
| /robots.txt | SEO robots file | High |

---

## SECTION 4 — DESIGN SYSTEM TOKENS

All tokens defined in src/app/globals.css as CSS custom properties.

Brand colours:
  --brand-green:    #1B4332   Forest Green — primary buttons, accents
  --brand-gold:     #B7922A   Warm Gold — eyebrow text, highlights
  --brand-charcoal: #2D2D2D   Charcoal — hero backgrounds, dark sections
  --brand-cream:    #FAF7F2   Warm Cream — section backgrounds
  --brand-white:    #FFFFFF   White — card backgrounds, text on dark

WhatsApp green: #25D366
Body text: #4b5563
Muted text: #6b7280
Border: #e5e7eb

Typography:
  Headings — Georgia, Times New Roman, serif
  Body — System sans-serif (-apple-system, sans-serif)
  No custom web fonts loaded in Phase 1

---

## SECTION 5 — FORMS AND LEAD CAPTURE

### Contact Form
URL: /contact
File: src/app/contact/page.tsx
Formspree endpoint: https://formspree.io/f/mqevykjn
Emails to: daryl.chanwt@gmail.com
Fields: Full Name, Email, Country, Interest, Travel Period, Group Size, Message, Consent

### Partner Application Form
URL: /partners/join
File: src/app/partners/join/page.tsx
Formspree endpoint: https://formspree.io/f/mqevykjn
Subject tag: New Partner Application - J. Inspired
Fields: Business Name, Contact Name, Email, WhatsApp, Website, Category, Location, Years, International clients, Services, Why partner, Consent

### WhatsApp Lead Channel
Number: +60123700348
Format: https://wa.me/60123700348?text=[URL-encoded message]
Floating button appears on every page, fixed bottom-right.

---

## SECTION 6 — DEPLOYMENT

Platform: Vercel Hobby (Free)
Project name: j-inspired-website
Dashboard: vercel.com

Deployment workflow:
  Developer pushes to GitHub main branch
  Vercel webhook triggers automatic build
  Next.js build runs — typically 60 to 90 seconds
  Build passes — deployed to production
  journeyinspired.travel updated automatically

Every push to main auto-deploys to production. Always test locally before pushing.

### Branch Strategy

| Branch | Purpose | Auto-Deploys |
|--------|---------|-------------|
| main | Production — live site | Yes |
| develop | Active development | No |
| feature/* | New features | No |
| hotfix/* | Urgent fixes — merge to main | No |

Branch protection is active on main. To push directly: disable protection in GitHub Settings > Branches, push, then re-enable.

---

## SECTION 7 — LOCAL DEVELOPMENT

Prerequisites: Node.js LTS 20+, npm, Git, VS Code

Setup commands:
  git clone https://github.com/JInspiredMY/JInspired-Website.git
  cd JInspired-Website
  npm install
  npm run dev
  Open http://localhost:3000

Common commands:
  npm run dev    Start development server with Turbopack
  npm run build  Build for production
  npm run start  Run production build locally
  npm run lint   Run ESLint checks

IMPORTANT — File writing in terminal: On macOS M-series chips with zsh, large heredoc blocks fail when pasted. Use Python scripts instead. Example:
  python3 << 'PYEOF'
  import os
  with open('filename.tsx', 'w') as f:
      f.write(content)
  PYEOF

---

## SECTION 8 — MAINTENANCE PROCEDURES

### Adding a New Page
1. Create folder: src/app/[page-name]/
2. Create file: src/app/[page-name]/page.tsx
3. Export a default React function component
4. Add navigation link in Header.tsx if needed
5. Test locally at localhost:3000/[page-name]
6. Commit with descriptive message and push to main

### Updating Page Content
1. Open relevant page.tsx in VS Code
2. Edit content directly
3. Save and verify at localhost:3000
4. Commit and push — Vercel auto-deploys

### Updating WhatsApp Number
If the WhatsApp number changes run this from the project root:
  find src -type f -name "*.tsx" | xargs sed -i '' 's/OLD_NUMBER/NEW_NUMBER/g'
Then commit and push.

### Adding a New Experience Product
1. Create folder: src/app/experiences/[PRODUCT-ID]-[product-slug]/
2. Create page.tsx using existing product page as template
3. Add product card to src/app/experiences/page.tsx experiences array
4. Link from relevant destination page
5. Test locally, commit, push

### Updating Formspree Form
1. Log in at formspree.io and get new form ID
2. Update action attribute in contact/page.tsx and partners/join/page.tsx
3. Test a form submission and confirm email received
4. Commit and push

---

## SECTION 9 — SECURITY

| Item | Status | Notes |
|------|--------|-------|
| HTTPS | Active | Vercel provides SSL by default |
| Branch protection on main | Active | Prevents direct pushes |
| No API keys in repository | Compliant | Formspree ID is public-safe |
| No database | Not applicable | Static site |
| No user authentication | Not applicable | Phase 1 is public-facing only |
| No payment processing | Not applicable | Bookings handled offline in Phase 1 |

Never commit passwords, API keys, tokens, or payment credentials to the repository.

---

## SECTION 10 — KNOWN ISSUES AND DECISIONS

### Known Issues — July 2026

| Issue | Impact | Resolution |
|-------|--------|-----------|
| Hydration warning in browser console | Visual only — no functional impact | Caused by browser extension; not a code issue |
| Branch protection blocks direct push to main | Workflow friction | Disable temporarily, push, re-enable |

### Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Next.js App Router over Pages Router | Future-proof, server components support |
| CSS custom properties over Tailwind utilities | Easier brand token management |
| Formspree over custom backend | Zero backend complexity in Phase 1 |
| Static pages over CMS | Simplest Phase 1 architecture |
| Vercel Hobby | Free for Phase 1 volume — upgrade when traffic warrants |
| WhatsApp links only — no chat widget | No AI, no third-party chat tools in Phase 1 |

---

## SECTION 11 — FUTURE ROADMAP

Phase 1 Current: Static Next.js, Formspree forms, WhatsApp leads, manual curation.
Phase 2 Marketplace: Headless CMS, partner directory with database, booking inquiry system.
Phase 3 OTA: API integrations with third-party OTAs, server-side API layer.
Phase 4 to 5 AI: AI concierge, recommendation engine, personalisation — NOT before Phase 3 is complete.

GOVERNANCE RULE: No AI architecture components may be introduced until formally approved by the founder and documented in this repository. This applies to all chatbots, recommendation engines, LLM integrations, and autonomous workflows.

---

## DOCUMENT GOVERNANCE

Review Frequency: On every significant website change
Next Review: After SEO implementation
Approved By: Daryl Chan, Founder
Repository Location: JInspiredMY/JInspired-Website/docs/TECHNICAL_ARCHITECTURE_v1.0.md

WEB-TECH-001 v1.0 | July 2026 | Phase 1 Non-AI | GitHub SSOT
© J. Inspired. Curating Transformational Travel Experiences.
