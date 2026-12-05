# WEBSITE ANALYSIS — lionhealthcare.ca (Reference Architecture Only)

> **Scope & ethics note:** This document analyzes the *structure, UX patterns, and content architecture* of
> lionhealthcare.ca for use as an inspiration reference. It deliberately does **not** reproduce the site's
> marketing copy verbatim, and the blueprint in §11 contains no Lion Healthcare branding, names, statistics,
> or contact details. All copy directions marked "ORIGINAL" must be newly written.
>
> **Source:** Single Vite/React SPA bundle (`index-*.js` ~274KB) + stylesheet (`index-*.css`).
> Content is client-rendered, so everything below was extracted from the JS/CSS bundles and route table.

---

## 1. Complete Sitemap

| # | Path | Page | Purpose |
|---|------|------|---------|
| 1 | `/` | Home | Conversion hub: hero → trust → stats → services overview → 4-step process → about teaser → contact teaser |
| 2 | `/services` | Services | Catalog of 9 care service categories, each with its own image + explanatory copy |
| 3 | `/about-us` | About Us | Company story, one-vendor proposition, team grid |
| 4 | `/contact-us` | Contact Us | Lead capture form + contact details |
| 5–11 | `/team-aleksandra-stojanovic`, `/team-amandeep-singh`, `/team-anna-smith`, `/team-daniel-beard`, `/team-harleen-kaur`, `/team-mansi-mansi`, `/team-natasha-zivic` | Individual team profiles | One dedicated page per team member with full biography |

**Routing model:** `react-router-dom` (v6+), SPA with `BrowserRouter`. Team pages are individually declared
routes (slug-per-member), not a single dynamic `/team/:slug` route — worth improving in the new build.

**Hero background images per page** (CSS `url('/images/*.jpg')`):
- `/images/about-hero-bg.jpg`
- `/images/services-hero-bg.jpg`
- `/images/contact-hero-bg.jpg`
(Home hero likely uses an inline image/video rather than a CSS background.)

---

## 2. Global Header

- **Type:** SPA top navigation, shared across all pages.
- **Nav labels:** `Home` · `About Us` · `Services` · `Contact Us` (+ a standalone "Contact" CTA button variant).
- **Behavior:** Standard `react-router` `Link`s (SPA navigation, no full reload). "Back to Home" link exists on
  internal pages (likely mobile or 404-adjacent).
- **CTA placement:** A contact/action button lives in the header region — header CTA is a conversion constant.
- **New-build improvement:** sticky/transparent-to-solid header on scroll, mobile drawer menu (the original
  appears desktop-first with limited mobile nav evidence).

---

## 3. Global Footer

- **Copyright line:** "Copyright © 2023 All rights reserved." (dated — a gap worth fixing in the new build).
- **Links:** mirrors the 4 main routes.
- **Contact anchors:** `mailto:contact@lionhealthcare.ca`, visible phone number, physical address (Yonge Street,
  Toronto area) rendered as clickable `tel:`/`mailto:` links.
- **Structure:** modest, single-band footer — logo/brand + nav column + contact column + legal line.
- **New-build improvement:** add 4 columns (brand+blurb, sitemap, services list, contact), social icons,
  legal row (Privacy/Terms).

---

## 4. Home Page

Section order (assembled from component strings and route content):

### Section 1 — Hero
- **Purpose:** Instantly state the value proposition + route visitors to contact.
- **Layout:** Full-width hero, headline + subheadline stacked left (or centered) over imagery; trust strip beneath.
- **Heading:** "Smooth, Stress-Free Staffing Anywhere in Canada 24/7" *(paraphrase for new build — see §11)*.
- **Content purpose:** Who it's for (long-term care homes, retirement residences, hospitals) and what it solves
  (scheduling/staffing gaps — temporary, permanent, or contract). Summarized, not copied.
- **CTA:** Primary "Contact Us" button in hero.
- **Visuals:** Hero photo (healthcare/care-setting imagery; one alt text found: "Team of doctors having a meeting").

### Section 2 — Trust/Checkbox Strip
- **Purpose:** Overcome the #1 objection (staff quality/compliance) immediately after the hero.
- **Layout:** Single horizontal strip, three check-marked items.
- **Content purpose:** Three proof points, paraphrased:
  1. Deep candidate pools (large bench of pre-screened staff)
  2. Direct recruitment feeds from colleges
  3. Comprehensive compliance checks before deployment
- **CTA:** none.
- **Visuals:** ☑ check icons; plain text on accent or dark band.

### Section 3 — Statistics / Counters
- **Purpose:** Quantified social proof.
- **Layout:** 3-column counter row (animated count-up is implied by the counter `value` fields).
- **Items** (labels + values — new build MUST write its own numbers):
  - "Shifts Filled Across Canada" — 300,876
  - "Personal Support Workers Supplied" — 6,948
  - "Long Term Care Facilities Serviced" — 365
- **CTA:** none.
- **Visuals:** big numerals in brand color, small uppercase labels.

### Section 4 — Services Overview ("Our Healthcare Services" / "Lion Healthcare Services")
- **Purpose:** Preview the service catalog and funnel to `/services`.
- **Layout:** Card grid (the 9 service cards seen on the Services page are the same component reused).
- **Heading:** "Our Healthcare Services".
- **Content purpose:** One card per care service (see §5 list), short one-liner each.
- **CTA:** "More About Us"-style secondary links + "View all services" path to `/services`.
- **Visuals:** photo per card.

### Section 5 — Staffing Positions / One-Vendor Pitch
- **Purpose:** Communicate breadth of roles supplied (not just clinical).
- **Layout:** Text block or list-band.
- **Content purpose (paraphrased):** Supplies RNs, RPNs, PSWs, resident support aides, dietary aides, 1-to-1
  security staff, housekeepers, RSWs and more — "anything else you might need" positioning; one phone call away.
- **CTA:** implicit — phone/contact.
- **Visuals:** role chips or icon list.

### Section 6 — How It Works (4-Step Process)
- **Purpose:** Demystify the engagement; show speed + rigor.
- **Layout:** 4 sequential steps (numbered cards / timeline).
- **Steps (titles as found — generic enough to reuse conceptually):**
  1. **"Tell us which position and how many staff you need"** — intake request.
  2. **"Database Deep Dive"** — match request against internal candidate pools and networks.
  3. **"Onboarding and Document Submission"** — certifications, vaccine records, and relevant documentation
     submitted to the client *before* the staff member arrives on site.
  4. **"Ongoing Support and Check Ins"** — weekly check-ins, culture-fit monitoring, feedback loop.
- **CTA:** end-of-process contact nudge.
- **Visuals:** numbered step cards, icons per step.

### Section 7 — Quality / Standards Statement
- **Purpose:** Trust-building between process and proof.
- **Heading candidates found:** "Quality of Care Services", "Standards of Treatment", "Healthcare Staffing",
  "Canada Wide Staffing", "Everything Under One Roof".
- **Content purpose (paraphrased):** Rigid vetting/hiring ensures only highly-vetted staff reach the client;
  nationwide network lets them fill a position quickly so no shift goes unfilled; "everything under one roof"
  single-vendor convenience across the country.
- **CTA:** none or secondary.
- **Visuals:** brand band / supporting imagery.

### Section 8 — About Teaser
- **Purpose:** Humanize the agency; bridge to `/about-us`.
- **Heading:** "About Lion Healthcare".
- **Content purpose (paraphrased):** Experience, competence, and passion for Canadian healthcare; brief mission.
- **CTA:** "More About Us" button → `/about-us`.
- **Visuals:** team/office photo.

### Section 9 — Contact Teaser ("Let's Get In Touch")
- **Purpose:** Final conversion point before footer.
- **Content purpose (paraphrased):** "Shoot us a message — we'd love to chat about relieving your staffing pressures."
- **CTA:** Contact button → `/contact-us`; mailto/phone links.
- **Visuals:** contact band with brand background.

---

## 5. Services Page

- **Hero:** `services-hero-bg.jpg` background + page title + intro line.
- **Layout:** Repeating service card component — **one card per service**, each with photo, service title,
  and a definitional paragraph (what the service means). Cards appear in a grid; the same component is reused
  on the Home overview section.

**The 9 service categories** (name · purpose · copy direction — all descriptions were definitional/
dictionary-style text; new build writes ORIGINAL copy):

| Service card | What it communicates | Image (as found) | Suggested original copy direction |
|---|---|---|---|
| **Nursing Services** | RN/RPN-level clinical care in all settings, collaborative & autonomous | `service-nursing-services.jpg` | Describe RN/RPN coverage for LTC, retirement, hospital; shift flexibility |
| **24/7 Care** | Around-the-clock coverage availability | (hero-adjacent) | Position always-on staffing; no unfilled shifts |
| **Personal Care** | Help with daily living: hygiene, toileting, dressing, supervision | `service-personal-care.jpg` | Dignity-first ADL support by PSWs |
| **Companion Care** | Emotional support & companionship (the found text oddly references pet care — likely a template leftover; a content-hygiene lesson: verify every description) | `service-companion-care.jpg` | Companionship, conversation, activity engagement for seniors |
| **End Of Life Care** | Palliative support in final hours/days/months; mental & emotional wellbeing | `service-end-of-life-care.jpg` | Compassionate, family-inclusive end-of-life support |
| **Post Hospital Care** | Recovery support after hospitalization (surgery, accident, illness) | `service-post-hospital-care.jpg` | Smooth discharge-to-recovery transitions |
| **Medication Management** | Complete, accurate medication lists (the "brown bag method" was referenced) | `service-medication-management.jpg` | Med reconciliation & adherence support |
| **Safety Care** | Behavioral-challenge prevention & management training ("more than crisis management") | `service-safety-care.jpg` | Trained staff for complex behavioral needs |
| **Transportation Services** | Care during patient transport; transport/emergency nurses en route | `service-transportation.jpg` | Safe, accompanied medical transport |

**Additional content on the page:** a "positions we supply" list (RN, RPN, PSW, RSA, Dietary Aides, 1-to-1
Security, Housekeepers, and more) framing the staffing breadth beyond service lines.

**CTA pattern:** per-page hero CTA + closing contact band.

**Image/visual direction for new build:** one consistent photo per service, warm care-setting photography,
consistent aspect ratio (landscape ~4:3), soft rounded corners.

---

## 6. About Page

- **Hero:** `about-hero-bg.jpg` + title + intro.
- **Structure:**
  1. **Company introduction** — short mission statement. Found positioning line (paraphrased): experience,
     competence, and deep passion for Canadian healthcare drives the agency.
  2. **Staffing proposition** — the "one vendor does it all" pitch: deploy needed staff anywhere across the
     country; nationwide registered + non-registered network; speed claim ("no shift goes unfilled" concept).
  3. **Team structure** — a grid of 7 team members, each linking to an individual profile page.
  4. **Profile cards → full profiles.**
  5. **CTA structure:** "Back to Home" / contact nudge near the end.

**Team roster (structure to replicate with DIFFERENT people — do not reuse names/roles/bios):**

| Member (original site) | Role | Profile page exists |
|---|---|---|
| Anna Smith | Regional Director of Operations | ✓ `/team-anna-smith` |
| Amandeep Singh | Field Manager | ✓ `/team-amandeep-singh` |
| Aleksandra Stojanovic | Regional Director–type (Ops leadership) | ✓ `/team-aleksandra-stojanovic` |
| Daniel Anthony Beard | Regional Manager / Community-services background | ✓ `/team-daniel-beard` |
| Harleen Kaur | Scheduling Manager | ✓ `/team-harleen-kaur` |
| Mansi Mansi | Scheduling Manager | ✓ `/team-mansi-mansi` |
| Natasha Zivic | Talent and Quality Manager / Recruiter | ✓ `/team-natasha-zivic` |

**Profile-card structure:** photo (`.jpeg/.jpg` per member, e.g. `team-anna-smith.jpg`), name, role title,
short teaser → link to full page.

**Full-profile page structure:** hero/large photo → name → role → 2–4 paragraph biography covering
(background/education, experience domains, personal approach/philosophy, notable commitments).
Some bios include personal-touch lines (e.g., a "person-centered care pledge" mention) — good pattern to keep
as an "authenticity detail" slot.

**Team-page roles to mirror in the new build:** Ops leadership (regional), field/client managers, scheduling,
recruiting/talent. This composition communicates "we can actually serve you operationally."

---

## 7. Contact Page

- **Hero:** `contact-hero-bg.jpg` + title + short invite ("shoot us a message" tone — paraphrase).
- **Layout:** Two-zone: contact info block + form block.
- **Form fields (from form input `name` attributes):**
  - `name`
  - `email`
  - `phone` (labeled "Phone No.")
  - `message`
  - `botcheck` — **honeypot spam field** (hidden from humans; bots fill it → submission rejected). Keep this pattern.
- **Form integration:** **Web3Forms** (`VITE_WEB3FORMS_ACCESS_KEY` env var) — forms POST to a third-party
  endpoint; no backend database for contact submissions.
  - **Email subject template:** `New enquiry from lionhealthcare.ca`
  - **Success state:** friendly inline confirmation ("Thanks — your message has been sent. We'll be in touch soon.")
  - **Lesson:** the site relies on env-injected third-party form keys — the new build should implement a
    first-party POST to its own API (the mediline project already has `/api/leads` + MongoDB).
- **Contact information structure:**
  - Phone — clickable `tel:` link, shown as `(647) 559-2990` (new build: own number)
  - Email — clickable `mailto:` link
  - Location — street address with "Location" label
  - Icons per contact channel (Phone / E-mail / Location labels found as field titles)
- **CTA:** form submit button ("Send"/equivalent) + header contact button.
- **Footer:** global footer as §3.

---

## 8. Reusable Components

| # | Component | Notes |
|---|---|---|
| 1 | `Navbar` | Links: Home, About, Services, Contact + header CTA |
| 2 | `Footer` | Brand + sitemap + contact + copyright |
| 3 | `PageHero` | Reusable hero with per-page background image, title, subtitle, optional CTA (3 bg variants found) |
| 4 | `Button` / `CTALink` | Primary (solid brand), secondary (outline/link); used in hero, sections, cards |
| 5 | `TrustStrip` | Checkbox-proof-points band |
| 6 | `StatCounter` | Animated number + label (×3 instances) |
| 7 | `SectionHeading` | Eyebrow/title/subtitle consistent heading block |
| 8 | `ServiceCard` | Image + title + description + link — reused on Home overview & Services page |
| 9 | `ProcessStep` / `StepsTimeline` | Numbered 4-step component |
| 10 | `TeamCard` | Photo, name, role, teaser, link |
| 11 | `TeamProfilePage` | Template rendering any member's bio from data |
| 12 | `ContactForm` | Fields + honeypot + validation + success/error states |
| 13 | `ContactInfoItem` | Icon + label + clickable value (tel/mailto/address) |
| 14 | `CTABand` | Closing "get in touch" band before footer |
| 15 | `ScrollToTop` | Route-change scroll reset (implied by SPA) |
| 16 | `BackLink` | "Back to Home" style contextual link |

---

## 9. Design System

**Typography**
- Fonts (Google Fonts loaded): **Oswald** (400–700) for display/headings — condensed, strong, institutional;
  **Lato** (400/700/900) for body/UI; **Roboto Slab** (400–700) as secondary/serif accent (likely quotes or
  editorial emphasis).
- Clear hierarchy: large bold hero H1 → section H2 → card H3 → body/labels.

**Colors (extracted from compiled CSS, by usage frequency)**
- `#040447` — dominant **deep navy/indigo** (primary brand, dark sections, footer/hero bands) — 12 occurrences
- `#00e5cc` — **bright teal/turquoise** accent (highlights, buttons/links, stats) — 3 occurrences
- `#000e44` — darker navy variant (gradients/hovers)
- `#f6f8fb`, `#ecfdfb`, `#befff8` — very light page/tint backgrounds
- `#c0392b` — error red (form validation)
- `#e7e7e7`, `#7a7a7a` — borders/muted text
- Palette story: dark navy authority + teal vitality on white — note this is a *different* palette from the
  Mediline brand (blue/green). The new Mediline build keeps Mediline's #0068B5/#6BCB2D system; only the
  *layout patterns* transfer.

**Buttons** — pill or slightly-rounded solid buttons; primary filled in accent/brand, plus text-link variants
("More About Us", "Back to Home").

**Cards** — image-topped cards with light background, rounded corners, description text, subtle link.

**Spacing** — generous section padding (typical ~80–100px bands), consistent gutters.

**Border radius** — moderate rounding on cards/images/buttons (soft but not fully pill everywhere).

**Icons** — small line icons for contact channels and process steps; ☑-style checks in trust strip.

**Image treatment** — full-bleed photographic heroes with (implied) dark overlay for text contrast;
uniform landscape service photos; portrait team photos.

**Section backgrounds** — alternation: white/light sections vs. dark navy bands (stats, footer, some CTAs)
to create rhythm.

**Navigation behavior** — SPA route transitions; per-page hero anchors each page.

**Mobile layout** — cards and grids presumably stack single-column; hero text scales down. No strong evidence
of a hamburger drawer in the bundle — **treat mobile nav as underspecified and design a proper drawer**.

**Desktop layout** — standard 12-col container (~1140–1200px), multi-card grids (3-up), 3-up stats,
4-up process steps.

---

## 10. Website Functionality

- **Contact form** — Web3Forms third-party submission (`VITE_WEB3FORMS_ACCESS_KEY`), honeypot spam trap,
  success message, email subject line template, fields: name / email / phone / message.
- **Navigation** — client-side routing (react-router-dom v6+); routes: `/`, `/about-us`, `/services`,
  `/contact-us`, 7 `/team-*` routes.
- **CTAs** — hero button, section buttons, closing contact band, header button, tel/mailto links.
- **Links** — internal (SPA `Link`s) + external anchors (`mailto:`).
- **Interactive components** — animated stat counters (number tweening), standard hover states.
- **Animations** — no heavy animation framework in the main bundle; light CSS transitions. (Contrast: the
  Mediline project ships GSAP + Framer Motion — new build can exceed the reference here.)
- **No CMS** — all content is hard-coded in React components; team bios and services live in component data.
  No database-backed content.

---

## 11. NEW WEBSITE BLUEPRINT (fully original)

Build a **fictional-independent healthcare staffing site** for the existing Mediline brand
(Mediline palette: primary blue `#0068B5`, accent green `#6BCB2D`, ink `#1F2D3D`, soft white `#F8FBFC` —
per `src/THeme.txt`). All copy below is a *direction*, to be freshly written.

### Brand voice
Confident, warm, operationally credible. Short declarative headlines; proof-led body copy; no jargon walls.

### Sitemap (improved from reference)
```
/                    Home
/services            Services (9 categories)
/about               About (story + team grid)
/team/:slug          Team profile (ONE dynamic route, data-driven)
/contact             Contact (form + info)
/privacy, /terms     Legal stubs (new — reference lacked these)
```

### Home — original section plan
1. **Hero** — H1 direction: "Reliable healthcare staff, wherever and whenever you need them."
   Sub: who it serves (LTC homes, retirement residences, hospitals) + temporary/permanent/contract framing.
   Primary CTA "Request Staff" → `/contact`; secondary CTA "Explore Services".
2. **TrustStrip** — three original proof points: *pre-screened candidate pool · verified credentials &
   immunization records · college recruitment partnerships*.
3. **Stats** — animated counters with **Mediline's own real numbers** (placeholder until client supplies:
   e.g., "shifts filled", "facilities served", "care professionals in network").
4. **Services Overview** — 3–6 `ServiceCard`s + "View all services" link.
5. **Roles We Supply** — chip grid: RN, RPN, PSW, dietary aide, housekeeping, 1:1 support, security, RSW.
6. **How It Works** — 4 steps: (1) Share your need → (2) We match from vetted pools → (3) Documents & clearances
   sent before day one → (4) Scheduled check-ins & feedback.
7. **Why Mediline** — quality statement band (vetting rigor + nationwide/24-7 coverage angle).
8. **About teaser** — mission + "Meet the team" CTA.
9. **Testimonial or quote band** (optional upgrade over reference).
10. **CTA band** — "Tell us what you need — we'll take it from here." → `/contact`.

### Services page — original copy directions (one card each)
| Service | Copy direction |
|---|---|
| Nursing Services | RN/RPN coverage across LTC, retirement & hospital settings, per-shift to long-term |
| 24/7 On-Call Coverage | Nights, weekends, stat holidays — escalation-ready fill |
| Personal Care | Dignity-focused daily-living support (hygiene, dressing, mobility) |
| Companion Care | Meaningful engagement, conversation, activities to reduce isolation |
| End-of-Life Care | Gentle palliative presence for residents and families |
| Post-Hospital Recovery | Safe transition home or back to residence after discharge |
| Medication Support | Accurate administration & documentation, adherence reminders |
| Behavioural Support | Trained staff for responsive behaviours, de-escalation first |
| Patient Transportation | Accompanied, care-aware transport to appointments |
Each card: original ~40–60 word description, one original photo, link to contact.

### About page
- Mission intro → what makes us different (single accountable vendor, Canadian coverage) →
  **Team grid from `teamMembers.ts` data** (7–8 fictional/original members with original bios) →
  values band (compassion, reliability, compliance) → CTA.

### Contact page
- Split layout: info card (phone, email, address, hours) + form
  (name, organization, facility type, role needed, staff count, email, phone, message —
  richer than reference, matching Mediline's existing `/api/leads` schema).
- Honeypot + client validation + first-party POST `/api/leads` (MongoDB) + success state.

---

## 12. Developer Implementation Plan

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS (+ React Router v7, Framer Motion or GSAP — already in
the Mediline repo).

**Folder structure (extends existing `mediline` repo):**
```
src/
├─ main.tsx
├─ App.tsx                      # Router + layout shell
├─ index.css                    # Mediline tokens (already exists — keep)
├─ types/
│  ├─ service.ts                # Service interface
│  └─ team.ts                   # TeamMember interface
├─ data/
│  ├─ services.ts               # 9 service objects (name, slug, blurb, image, body)
│  ├─ teamMembers.ts            # member objects (name, slug, role, bio[], photo)
│  ├─ stats.ts                  # { value, label, suffix }
│  └─ processSteps.ts           # { number, title, description, icon }
├─ lib/
│  ├─ utils.ts                  # cn() — exists
│  └─ gsap.ts                   # exists
├─ hooks/
│  ├─ useCountUp.ts             # animated stats (IntersectionObserver trigger)
│  └─ useLeadForm.ts            # react-hook-form + zod + POST /api/leads
├─ components/
│  ├─ layout/  Navbar.tsx, Footer.tsx, PageShell.tsx
│  ├─ ui/      Button.tsx, SectionHeading.tsx, Card.tsx, Badge.tsx, Input.tsx, Textarea.tsx, Select.tsx
│  └─ sections/
│     ├─ Hero.tsx, PageHero.tsx, TrustStrip.tsx, StatsRow.tsx
│     ├─ ServicesOverview.tsx, ServiceCard.tsx, RolesChips.tsx
│     ├─ ProcessSteps.tsx, WhyBand.tsx, AboutTeaser.tsx, TeamCard.tsx
│     ├─ CTABand.tsx, ContactForm.tsx, ContactInfo.tsx, TestimonialBand.tsx
├─ pages/
│  ├─ HomePage.tsx
│  ├─ ServicesPage.tsx
│  ├─ AboutPage.tsx
│  ├─ TeamMemberPage.tsx        # dynamic /team/:slug + NotFound fallback
│  └─ ContactPage.tsx
└─ server/ (existing) index.js  # POST /api/leads → MongoDB
```

**Data structures:**
```ts
// types/service.ts
export interface Service {
  slug: string
  name: string
  tagline: string        // one-liner for cards
  body: string           // 2–3 sentence original description
  image: string
  icon: string           // lucide icon name
}

// types/team.ts
export interface TeamMember {
  slug: string
  name: string
  role: string
  region?: string
  photo: string
  teaser: string         // 1 sentence for the card
  bio: string[]          // paragraphs for the profile page
  pledge?: string        // optional authenticity detail line
}
```

**Routing:**
```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/services" element={<ServicesPage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/team/:slug" element={<TeamMemberPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```
`TeamMemberPage` looks up `useParams().slug` in `teamMembers.ts`; unknown slug → 404 page with "Back to Home".

**Responsive strategy:** Tailwind mobile-first; grids `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3/4`;
stats `grid-cols-1 sm:grid-cols-3`; process steps vertical timeline on mobile, horizontal on desktop;
hero min-height `svh` units; mobile nav = slide-down drawer with focus trap.

**Form strategy:** react-hook-form + zod schema mirroring the server schema
(name, organization, facilityType, positionRequired, staffCount 1–500, email, phone, message ≤1500,
hidden honeypot field); POST to `/api/leads` (Vite proxy → :5000); states: idle/submitting/success/error;
inline field errors; disabled submit while pending.

---

## 13. Final Build Checklist

**Pages**
- [ ] Home (10 sections per blueprint §11)
- [ ] Services (9 cards + roles list + CTA)
- [ ] About (story + team grid + values)
- [ ] Team profile `/team/:slug` with 404 fallback
- [ ] Contact (info + form)
- [ ] Privacy & Terms stubs

**Sections & components**
- [ ] Navbar (desktop links + mobile drawer + sticky CTA)
- [ ] Footer (4 columns + legal row, dynamic year)
- [ ] PageHero reused on 4 inner pages with distinct imagery
- [ ] TrustStrip, StatsRow (count-up), ServiceCard, ProcessSteps, TeamCard, CTABand
- [ ] SectionHeading for consistent eyebrows/titles

**Responsive behavior**
- [ ] Single-column stacking ≤640px; 2-col md; 3–4 col lg
- [ ] Mobile drawer with focus trap + body scroll lock
- [ ] Hero text scales with `clamp()`
- [ ] No horizontal scroll at 360px

**Forms**
- [ ] Zod-validated lead form; all server-required fields covered
- [ ] Honeypot field (botcheck-style)
- [ ] Submitting/success/error states; POST to `/api/leads`
- [ ] Inline error messages, `aria-invalid`, `aria-describedby`

**SEO**
- [ ] Per-page `<title>` + meta description (document.title via route effect or react-helmet-async)
- [ ] Semantic landmarks: `header/nav/main/footer`, one `h1` per page
- [ ] Descriptive `alt` text on every image (reference had at least one weak alt — do better)
- [ ] Open Graph tags + favicon
- [ ] `sitemap.xml` + `robots.txt`

**Accessibility**
- [ ] Skip-to-content link (already in App.jsx ✓)
- [ ] WCAG AA contrast on navy/blue/green combos (verify green-on-white for text)
- [ ] Visible focus rings on all interactive elements
- [ ] Counters respect `prefers-reduced-motion`
- [ ] Form labels bound; honeypot `aria-hidden` + `tabIndex={-1}`
- [ ] Keyboard operable drawer/accordion/FAQ

**Performance**
- [ ] Lazy-load below-fold sections/images (`loading="lazy"`)
- [ ] Compress hero/service photos to WebP/AVIF ≤200KB
- [ ] Route-level code splitting (`React.lazy` for inner pages)
- [ ] Preload only the fonts actually used; `font-display: swap`

**Images**
- [ ] Original or properly licensed photography only (no copying reference assets)
- [ ] Consistent aspect ratios (hero 16:9, service 4:3, team 1:1)
- [ ] `width`/`height` set to prevent CLS

**CTA buttons**
- [ ] Header CTA + hero CTA + mid-page CTAs + closing CTABand on every page
- [ ] Phone `tel:` and email `mailto:` links everywhere contact is mentioned
- [ ] Single clear primary action per viewport

**Content hygiene (lesson from the reference site)**
- [ ] No leftover template text (the reference shipped a pet-care paragraph inside Companion Care)
- [ ] Real, verifiable statistics only — never copy a competitor's numbers
- [ ] Original bios for fictional/original team members; get real names/roles/bios approved before launch
- [ ] Copyright year automated

---
*End of analysis. Everything above describes architecture and patterns; all copy, names, numbers, images,
and branding in the new build must be original or owned by Mediline.*