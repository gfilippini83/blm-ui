# Blue Lake website: Phase 1 spec

**Site:** https://blulakemgmt.com
**Sources:** *Blue Lake Branding Guidelines* v1.1 (2026-12-09) and *Blue Lake Website Plan* v1.1 (2026-12-09).
**Stack:** unchanged. Next.js 16 static export + Tailwind 4 → S3 → CloudFront (see `infrastructure/`).
**Status:** in build on `feat/brand-phase-1`.

---

## 1. Goals

From the website plan §01:

| Goal | How the site does it |
|---|---|
| Establish credibility | Experience, service areas, sectors and client stories with results |
| Generate consultations | Every page ends in one action: *Schedule a consultation* (header button, page CTA, consultation band, fixed mobile button) |
| Support referrals | Every page stands alone and can be forwarded; clean URLs and per-page titles/descriptions |

Primary audience: owners and executives of small to large businesses.
Secondary: investors (Capital Partners, phase 2) and individuals (Advisory).
Measure: consultation requests, contact emails, LinkedIn referrals (analytics is out of scope for this pass; see §8).

## 2. Acceptance criteria

| # | Criterion |
|---|---|
| AC1 | Visual system matches the branding guide §09–§16: palette tokens, EB Garamond only, square corners, 1 px Pale Blue rules, 2 px Navy rule opening cards and stat rows, 8 px spacing grid |
| AC2 | Page template matches plan §03: navigation → headline → one-line summary → content blocks → consultation band → footer; 1200 px max width, 96 px side margins on desktop; headlines 40–48 px, body 18 px |
| AC3 | Header: logo, *Services · Industries · Client stories · About · Contact* and a *Schedule a consultation* button. Mobile: menu button and a consultation button fixed to the bottom |
| AC4 | Phase 1 pages exist at `/`, `/services/`, `/industries/`, `/client-stories/`, `/about/`, `/contact/`, with content per §5 |
| AC5 | Firm structure diagram on About: SVG, numbered flows reveal their description on hover/tap, stacked version on mobile, no fund sizes, LP names or ownership percentages |
| AC6 | No client is named unless marked approved in `content/site.ts`; no fees, business plan financials or first-person founder statements anywhere |
| AC7 | `npm run lint` and `npm run build` pass; every page renders with no console errors; layout holds at 375 px and 1440 px |

## 3. Visual system (branding guide)

### Colour tokens (`app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| `midnight` | `#0B1A33` | Hero, wordmark, dark backgrounds |
| `navy` | `#13294B` | Headlines, primary buttons, heavy rules, consultation band |
| `royal` | `#1F4E8C` | Key headline phrase (italic), section labels, links |
| `steel` | `#4A6FA5` | Icons, bullets, accent rules, descriptor |
| `body` | `#2E3A4F` | Body text on light |
| `muted` | `#5B6B82` | Secondary text, footer |
| `slate` | `#7D95B8` | Double rule, secondary labels |
| `pale` | `#C9D6E8` | 1 px rules on light; body text on Midnight |
| `mist` | `#EEF2F8` | Card and panel fills |
| `white` | `#FFFFFF` | Page background |

Ratio roughly 60 white/mist, 30 navy, 10 blue. Status colours (`#2F8F6B`, `#A62B2B`) only in charts and tables. Light theme only: the guide defines no dark mode.

### Type

EB Garamond (Google Fonts, self-hosted by `next/font`), weights 400/500/600, 700 only for large figures. Fallback Georgia.

| Role | Spec |
|---|---|
| Display | 500, line-height 1.05, 40–56 px |
| Heading | 600, 1.15 |
| Subhead | 400 italic, Muted |
| Body | 400, 1.4, 18 px, max ~75 characters per line |
| Label | 600, caps, +20% tracking, Royal Blue |

Rules: sentence case everywhere (including navigation: "Client stories"); headlines in hero/advertising end with a period; one key phrase per headline in Royal Blue italic (Pale Blue on dark); left-aligned.

### Components

- **Buttons:** square. Primary = Navy fill, white text, ` ›`. Secondary = white with Navy 1 px border. On dark, primary = white fill, Navy text.
- **Cards:** Mist fill, 2 px Navy top rule, no shadow, no radius.
- **Stat row:** 2 px Navy rule above; large figure (700) + label.
- **Section label:** `HOW WE WORK WITH YOU` style, with a 1 px Pale Blue rule running to the right edge.
- **Double rule:** two 64 px Slate Blue lines, under the logo in the hero.
- **Chips** (industries/capabilities): 1 px Pale Blue border. The guide asks for square corners on buttons, cards, panels and photos; chips follow the same rule.

### Logo and imagery

- The guide says to use supplied logo files only. **We don't have them yet**, so `components/Logo.tsx` draws a close stand-in of the landscape mark. Replace it with the supplied SVG (`public/brand/`) before launch.
- Hero: Midnight background with layered mountain, tree and lake silhouettes in navy tones; solid shapes only.
- Icons (Lucide outline, 1.75 px): not needed for phase 1 layouts; add with `lucide-react` when a design calls for them.
- No stock photography. Headshot and project photos arrive with the content (build plan step 1).

## 4. Site map and navigation

| Page | URL | Phase |
|---|---|---|
| Home | `/` | 1 |
| Services | `/services/` | 1 |
| Industries | `/industries/` | 1 |
| Client stories | `/client-stories/` | 1 |
| About | `/about/` | 1 |
| Contact | `/contact/` | 1 |
| Library | `/library/` | 2 |
| Capital Partners | `/capital-partners/` | 2 |

Footer: "Blue Lake" left; email, LinkedIn (phase 2 adds Library, Capital Partners, privacy) right, in Muted.

## 5. Page content

All copy lives in `content/site.ts`, so content changes don't touch layout code.

**Home** (plan §04): label *Professionalism. Integrity. Accountability.*; headline *We help your business **grow.***; sentence *Financial management, capital and advice from operators with more than a decade of experience.*; one button. Then *How we work with you* (4 engagement models, each *Read more ›* to Services until Library exists), *Selected client stories* (3), stats (10+ years experience · 8 service areas · 7 sectors), consultation band.

**Services** (plan §05): headline *Financial work that **moves the business forward.*** Eight service cards with a two-line description and a link to client stories. Second block: Advisory (coaching and tutoring for individuals) linking to Contact.

**Industries** (plan §06): seven sectors. Capabilities (8) move to About.

**Client stories** (plan §07): five categories, eight projects. Story format: challenge, work done, result, 120–200 words, one figure or exhibit, client quote where approved. Until a story's copy and client approval arrive, show the project and category only.

**About** (plan §08, §11): positioning line, founder profile (hidden until bio and headshot exist), core values, how we work, business lines, capabilities, firm structure diagram with entities and service flows.

**Contact** (plan §08): consultation form (name, company, email, phone, area of interest, message), email address, LinkedIn, response time.

### Content rules

- **Client names need approval** (plan §10: HBC, HBS, Beverly Hills, Reflect Coffee, Tokay Press, Chippewa, Airbnb). Each project has `clientApproved`; the client name renders only when it is `true`. All are `false` today.
- **Not on the site:** fees, business plan financials (guide §07 is internal), first-person founder statements, unverified figures.
- **Voice:** confident, plain, specific; short sentences; numbers over adjectives.

## 6. Contact form

A static site has no server to receive a form. Phase 1 ships the full form UI. Submitting opens the visitor's email app with a message to `hello@blulakemgmt.com` addressed and filled in, and the page says so.

**Follow-up (phase 1b):** a small API that sends the form through SES so visitors don't need an email app:
Lambda (function URL or API Gateway) → validates input, rate-limits, rejects bots (honeypot + Cloudflare Turnstile or similar) → `ses:SendEmail` from `forms@blulakemgmt.com` to the inbox. Terraform in `infrastructure/prod`, a new `lambda-function` module in `terraform-modules`. Needs SES production access first (the account is in the sandbox).

## 7. Open items (need the client)

| Item | Blocks |
|---|---|
| Supplied logo files (SVG/PNG, reversed, mark only) | Final logo, favicon |
| Founder bio and headshot | About founder profile |
| Client approvals to name each project, and story copy (challenge, work, result, figure, quote) | Named stories, story detail |
| Final contact email address and LinkedIn URL | Contact, footer |
| Name: "Blue Lake" vs "Bluelake" (plan §10) | Wordmark copy; the site uses "Blue Lake" per the brand guide |
| Response time to state on Contact | Contact copy (placeholder: one business day) |
| Privacy notice text | Footer link; needed once the form sends data to a server |

## 8. Build plan

| Step | Work | Status |
|---|---|---|
| 1 | Brand tokens, fonts, layout shell (header, mobile menu, consultation band, footer) | this pass |
| 2 | Home, Services, Industries, Client stories, About (with structure diagram), Contact | this pass |
| 3 | Replace stand-in logo, add founder profile, approved client names and story copy | waiting on content |
| 4 | Contact form API (Lambda + SES), privacy notice | follow-up |
| 5 | Analytics (privacy-friendly, e.g. CloudFront logs or Plausible) | follow-up |
| 6 | Phase 2: Library, Capital Partners, testimonials | later |
