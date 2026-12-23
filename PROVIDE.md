# What we need from you

A running list of assets, facts and decisions the site still needs. Tick items off as they come in. Placeholders on the live site are written in `[brackets]` so they're easy to find.

_Last updated: 22 Dec 2026_

## 🔴 High priority (visible on the site now)

- [ ] **Hero video**: a 10–20 s muted loop of real lab and bench work (soldering, probing boards, devices running). 1920×1080, H.264 MP4, under 8 MB. Save it as `public/video/hero.mp4` and it plays automatically.
- [ ] **Noraiz's headshot**: a professional photo, at least 1200 px tall. The current image is a casual outdoor shot (`public/images/leadership/noraiz.webp`).
- [ ] **Confirm the open roles** on /careers are still open: Embedded Systems Engineer (1–3 yrs), Hardware Engineer / PCB Designer (2–3 yrs), SEO Expert (2–4 yrs). Add any new ones.
- [ ] **Legal review of /privacy and /terms**: these are drafts. Fill in `[Date of legal review]` and `[jurisdiction to be confirmed]`.
- [ ] **More socials** (optional): LinkedIn and Instagram are live. Send Facebook, X, GitHub, Clutch, Behance or YouTube links if you open those accounts.

## 🟣 Portfolio update from the Services & Portfolio doc (22 Dec 2026)

- [ ] **Product screens for the new case studies.** These pages show a placeholder cover and a "More screens coming soon" panel. Drop screens into `public/images/work/<slug>/` as `cover.webp` + `01.webp`, `02.webp`… and run `npm run images:manifest`:
  - MedSyncIQ (`medsynciq`), RTBData (`rtbdata`), ChipMango AI Agent System (`chipmango-ai-agents`), SDM Collective (`sdm-collective`), Anant (`anant`)
  - TrialBridge and ChipMango currently use a screenshot of their public homepage as the cover. Swap in real product screens when you have them.
- [ ] **MangoCare app and portal screens**, once they exist. The case study shows the band render and the exploded view only.
- [x] **Confirm what can be public** (confirmed 22 Dec 2026): Fireside's $700k sales figure, ChipMango's funding and team size, the Cadence partnership wording, MedSyncIQ details while it's in development, the ChipMango AI agents while they're in-house, and the SDM "Lovable vulnerabilities" story.
- [ ] **Case-study PDFs**: the doc references PDFs (Fireside, AI Medik, Mirra, RTBData) and one-pagers for each problem. Send them if they should be downloadable from the site.

## 🟠 Content

- [x] **Hardware / embedded case studies**: done. MangoCare plus the hardware portfolio from `port/` are live under /work (Dec 2026). More are always welcome: problem, what we built, outcome, metrics and 4–8 photos or renders.
- [ ] **Real metrics for the older case studies**: the hardware portfolio and older software studies (SplitMart, Callcom, Keyper…) carry marketing figures approved for staging on 18 Dec 2026. Send real numbers (active users, uptime, time saved) to replace them where you have them.
- [x] **Real testimonials**: the placeholder quotes are gone. The site shows verified client reviews from the review reports (src/data/reviews.ts), credited to Ciylo, never to a person.
- [ ] **The rest of the team**: the site features 21 of 35 Ciylotrons. Send names, roles and portraits for the other 14.
- [ ] **Achievements and representation**: competitions, conferences, awards and talks where Ciylotrons represented Ciylo or Pakistan. The copy mentions this, and specifics would make it much stronger.
- [ ] **Solution timelines**: typical durations for each phase of the three solutions (Survey → Pilot → Rollout → Operate, and so on). They are shown without durations for now.
- [ ] **Engagement table**: typical lengths for Prototype / PoC, Dedicated team and Full project delivery, if you want them shown.
- [ ] **Certifications and partnerships**: any you actually hold (ISO, cloud partner tiers and so on). Nothing is claimed today.

## 🟡 Images (higher resolution wanted)

These portraits are under 450 px and look soft on large screens:
- [x] Muhammad Kaif: full-resolution portrait received and processed (Nov 2026)
- [ ] Hamza Tanveer (400 px original), Danish, Abuzar, Zaid Tahir, Mohsin Khan, Raheel Niaz, Huzaifa, Taimoor Hassan

Also useful:
- [ ] More **lab and project photos**: PCBs, prototypes, devices in the field, kiosks, robots.
- [ ] **Team photos** in the new studio, a group shot and candid work moments.
- [ ] **GIFs or short clips** of products in use, for case studies.
- [ ] Exported **I-Hospice composites** (the "Hospice-group-1..5" frames in Figma) to use as a better cover.
- [ ] Client logos for any new clients (SVG preferred).

## 🔵 Technical / accounts

- [ ] **Book a consultation (Google Calendar)**: visitors pick a free slot on the site; the booking lands in Google Calendar with a Meet link and invites. Needed:
  1. **The host calendar:** which Google account hosts the calls (Google Workspace or a normal Gmail, since ciylo.com mail is at GoDaddy), and which calendar. Its busy times decide which slots show as free.
  2. **A Google Cloud project** (console.cloud.google.com) with the **Google Calendar API** enabled, and an **OAuth client** (type "Web application", redirect URI `http://localhost:3000/api/google/callback`). Send the client ID; the client secret goes in Vercel as `GOOGLE_CLIENT_SECRET`, never in chat.
  3. **OAuth consent screen set to "In production"** (an unverified app is fine for one account). In "Testing" mode Google expires the login every 7 days and bookings stop working.
  4. **A one-time sign-in** by the host account: we run a local consent page, you click Allow, and the resulting refresh token goes into Vercel as `GOOGLE_REFRESH_TOKEN`.
  5. **Booking rules:** call length (e.g. 30 min), days and hours (in Asia/Karachi time, or show visitors their own time zone), gap between calls, minimum notice (e.g. 12 h), how far ahead (e.g. 3 weeks), max calls a day, holidays.
  6. **Who joins:** which team members get added to each booking, and whether to use Google Meet (default) or another link.
  7. **What to ask:** the questions on the booking form (e.g. name, email, company, what you're building, hardware / software / both).
  8. **Where the button goes:** replace "Get a free consultation" everywhere, or add "Book a call" next to the contact form.


- [x] **Send form emails from the website** (done 2026-12-24): the form posts to `/api/contact`, which uses Resend (ciylo.com is verified there) to email the team at `CONTACT_TO` (default `noraiz@ciylo.com`, reply goes to the visitor) and send the visitor an instant confirmation from `no-reply@ciylo.com`. Templates are EJS files in `src/emails/`: one for project, advisory, partnership and other enquiries, one for careers, one for the team copy. A hidden honeypot field stops simple bots.
  - [x] `RESEND_API_KEY` is set in both Vercel projects (production confirmed live 2026-12-24). Without it, the form falls back to opening the visitor's mail app.
  - Each enquiry type goes to its own inbox: new project and advisory → sales@, partnership → partner@, careers → careers@, other → info@. support@ is listed on /contact for existing clients. `CONTACT_TO` in Vercel overrides all of them (for testing).
  - [ ] **Applications: decide the format.** /careers has an "Open application" email link and the form's Careers option, but no CV upload. Should we add one (PDF, up to 5 MB, attached to the email)? CVs are personal data, so the privacy page will need a line on how long they are kept.
  - [ ] _(Optional)_ **Stronger spam protection:** a free Cloudflare Turnstile widget for ciylo.com (send the site key; the secret goes in Vercel as `TURNSTILE_SECRET_KEY`).
- [x] **Role inboxes created** in GoDaddy as aliases of noraiz@ciylo.com: info@, careers@, sales@, partner@, support@ (2026-12-24).
- [ ] **Review every contact option** (after the email setup is live): go through each way to reach Ciylo on the site and decide what stays, what changes and where each one sends. That covers:
  - the contact form on the home page and /contact
  - the email links on /contact, the home page, the footer, /careers, /privacy and /terms, plus the leadership cards on /about
  - the phone number and the WhatsApp button
  - the "Book a visit" button and the Google Map on /about
- [ ] **Cookie tracking** (later): pick the tracking tools (e.g. GA4, Meta Pixel, LinkedIn Insight). We'll then add a cookie consent banner that loads trackers only after the visitor accepts, and update /privacy with a cookie section. Decide together with Analytics below.
- [ ] **Check production settings**: ask Hamza to confirm `NEXT_PUBLIC_SITE_URL=https://www.ciylo.com` is set in his Vercel project and `NEXT_PUBLIC_ALLOW_INDEXING` is not.
- [ ] **Analytics**: say whether you want Vercel Web Analytics, GA4 or neither. The privacy page needs updating if analytics are added.
- [x] **Email to show publicly**: info@ciylo.com, and careers@ciylo.com on /careers (decided 2026-12-24).

## ✅ Received / done

- Branding Figma (logo, colours, posters, case-study decks)
- Website mockup HTML
- Office photos
- Partnerships: 2 international partners, ChipMango and Raising the Bar (RTB Data & Consulting), shown on the home page and About
- Client permission for all 10 case studies and all client logos (incl. ChipMango)
- Confirmed facts: 7+ years, 300+ products, 80+ clients, 20+ industries, 35-person team, clients in USA, UK, Germany, France, Malta, Nigeria, KSA and UAE
- Contact: noraiz@ciylo.com, +92 301 6475925, 9-A Aitchison Society, Lahore 53700

## 🔍 SEO audit follow-ups (Nov 2026) needing your input

The Claude SEO audit's technical, schema and quick content fixes are done. These need decisions or facts from you:
- [x] **Testimonials:** replaced by verified client reviews.
- [x] **Partner companies:** named (ChipMango and RTB).
- [ ] **Tosin's bio / About heading "Fortune 10 discipline":** confirm wording (Microsoft and Comcast aren't always Fortune 10).
- [x] **Hardware case studies:** published (see Content above).
- [ ] **Dedicated service pages:** we can build `/services/<id>` pages (embedded, PCB, IoT, edge AI, MVP) once you confirm tools/process details for each.
- [ ] **FAQ answers:** NDA/IP ownership, typical timelines and cost ranges you're happy to publish.
- [ ] **Brand consistency:** the old site uses "CiyloTech" and ciylotech socials; pick one name and handle set, then we can create a Wikidata entry.
- [ ] **CEO facts:** founding year and background for Noraiz's bio.
- [x] **Launch:** the site is live at www.ciylo.com (see "Check production settings" above).
