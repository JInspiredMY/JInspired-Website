@AGENTS.md

# CLAUDE.md — journeyinspired.travel

The **Phase 1 customer-facing launch site** for J. Inspired (go-live 1 Jan 2027). Live at journeyinspired.travel via Vercel project `j-inspired-website`. `main` is production.

**Status:** this site stays live through Phase 1. It is planned to merge into journeyinspired.group (repo `JInspiredMY/j-inspired-group`) in Q1 2027. Until then, keep fixes small and launch-focused. Do not start new features or a redesign here.

## Hard constraints

1. **Five pillars, exact names and order:** Health & Wellness Tourism; Education & Experiential Learning Tourism; Property & Lifestyle Tourism; Nature & Adventure Tourism; Culture & Heritage Tourism. "Eco and Cultural", "Nature, Eco & Adventure", "Group Travel" and "Curated Experiences" are **not** pillars.
2. **Health & Wellness is non-clinical curation.** J. Inspired arranges travel; licensed partner hospitals deliver all screening, consultations and medical advice. No clinical claims, outcomes, diagnoses or "medical consultations included" copy. Keep the disclaimer on health-screening pages.
3. **Enquiry-only.** Quote → invoice → bank transfer. No "book now", no prices, no online payment. CTAs go to WhatsApp or the Formspree enquiry form.
4. **No AI features** and no present-tense "AI-powered" copy.
5. **Never fabricate** partner names, testimonials, statistics, rankings or accreditations. Every number on the site needs a source.
6. **No links to routes that don't exist.** Check `src/app/` before adding a link.

## Commands

```bash
npm install
npm run dev
npm run build   # run before every PR
npm run lint
```

## Architecture

Next.js 16 App Router (read `node_modules/next/dist/docs/` before writing code; see AGENTS.md), TypeScript, Tailwind v4 plus hand-written CSS in `src/app/globals.css`. Pages are static JSX in `src/app/**/page.tsx`. Experience pages use product codes (W001, W002, E001, P001). Forms post to Formspree. The `?pillar=` query links are not wired to a filter yet.

## Known mistakes

- **Old pillar names keep coming back** from older docs (`docs/TECHNICAL_ARCHITECTURE_v1.0.md` and `docs/DESIGN_SYSTEM_v1.0.md` predate the 5-pillar model). Trust this file.
- **Unsourced statistics.** Removed in Dec 2026. Don't re-add them.
