# Trans Signpost UK

**Clear, factual guidance for trans people in the UK.**

Trans Signpost UK is an independent, calm, mobile-first static resource hub maintained by [Emma Hicks](https://www.linkedin.com/in/emmahicks01). It provides plain-English, scannable signposting grounded in UK legislation, NHS commissioning pathways, GOV.UK procedures, and established UK charities—without adverts, user tracking, databases, or backend servers.

---

## Key Features

- **Five Core Guidance Sections** with inline **Recent UK Developments** callout boxes kept in context:
  - **Myth-busting:** Evidence-based facts addressing common misconceptions about UK law, healthcare, and everyday identification.
  - **Healthcare:** Adult NHS referrals across all four UK nations (including GNRSS in England), GP referral guidance, shared care, the £19.80 NHS HRT Prepayment Certificate, blood monitoring, and private safety checks.
  - **Legal Rights:** Equality Act 2010 protections (Section 7), the August 2026 EHRC statutory Code of Practice context, Gender Recognition Certificates, workplace confidentiality, and devolved nation differences (including Northern Ireland).
  - **Change Names:** Unenrolled Deed Polls and Statutory Declarations across England, Wales, Scotland, and Northern Ireland (including witnessing vs. drafting fee guidance), plus step-by-step record updates for DVLA, HM Passport Office, GP/NHS, and HMRC Special Section D.
  - **Support Organisations:** Filterable directory of vetted UK charities, helplines, legal advocacy services, and regional support groups.
- **Practical Helpers (100% Client-Side):**
  - Copyable simple **GP Referral Request Letter** template.
  - Copyable standard **Unenrolled Deed Poll** wording (England & Wales / Northern Ireland).
  - Interactive **Record Update Checklist** saved locally in the visitor's browser (`localStorage`).
  - Instant cross-site keyword search and plain-English **Key UK Terms** glossary.
- **Safety & Accessibility First:**
  - Sticky **Quick Exit** button (`Esc`-safe redirect via `window.location.replace`).
  - **Urgent Support / Crisis Helplines** banner (`999`, `NHS 111`, `Samaritans 116 123`, `Switchboard LGBT+ 0800 0119 100`, `MindLine Trans+ 0300 330 5468`) with clickable `tel:` links.
  - Expandable **Reading & Display Options** toolbar (text size, line spacing, readable font choice, and light/dark appearance), plus print/save-as-PDF support.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React

No backend API routes, external API keys, databases, or analytics scripts are required.

---

## Editing Content

All guidance sections, recent UK updates, myth-vs-fact cards, support organisations, crisis helplines, templates, and disclaimers live in a single local data file:

```text
src/data/guidanceData.ts
```

You can update wording, `lastVerified` dates, official links, or organisation listings directly in `src/data/guidanceData.ts` without touching layout components.

---

## Project Structure

```text
├── index.html                        # Document metadata & Google Fonts (Fraunces + Plus Jakarta Sans)
├── package.json                      # Scripts & dependencies
├── vite.config.ts                    # Vite build configuration
└── src/
    ├── App.tsx                       # Root state, navigation, reading preferences & layout
    ├── index.css                     # Tailwind CSS v4 import, accessible reading tokens & print styles
    ├── main.tsx                      # React entry point
    ├── assets/images/                # Local hero imagery
    ├── data/
    │   └── guidanceData.ts           # All site copy, UK guidance data, templates & official links
    └── components/
        ├── AboutPage.tsx             # Mission, editorial standards & AI transparency statement
        ├── AccessibilityBar.tsx      # Reading & display controls (text size, spacing, font, theme)
        ├── Footer.tsx                # Footer navigation, maintainer link & legal disclaimer
        ├── GuidanceSectionPage.tsx   # Section layout, inline updates, filters, templates & checklist
        ├── Header.tsx                # Sticky site header, navigation & Quick Exit button
        ├── HomePage.tsx              # Hero, Start Here cards, cross-site search & glossary
        └── UrgentSupportBanner.tsx   # Crisis & peer support helpline directory
```

---

## Local Development

Prerequisites: Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Run TypeScript type checking
npm run lint

# 4. Build for production (outputs to dist/)
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deploying to Vercel (from GitHub)

Because Trans Signpost UK is a pure static Vite application, it deploys to Vercel with zero extra configuration:

1. Push this repository to GitHub.
2. Import the repository in **Vercel**.
3. Confirm the detected build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. No environment variables are required. Deploy.

---

## Disclaimer & Content Transparency

The information on Trans Signpost UK is provided for general signposting and informational purposes only and does not constitute legal, medical, financial, or professional advice. Users should always verify time-sensitive legal or NHS processes directly with official sources (such as GOV.UK, NHS, EHRC, Citizens Advice, or ACAS) or seek qualified professional advice.

Portions of the plain-English explanations, summaries, and sample template text were generated or structured with the assistance of AI tools and reviewed against official UK sources. This project is independent and not affiliated with the NHS, any UK government department, or any external organisation with a similar name.

*This site was created using Google AI Studio.*
