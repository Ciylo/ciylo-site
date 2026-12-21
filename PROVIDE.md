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

- [ ] **Book a Meeting feature** (planned): let visitors pick a time for the free consultation directly on the site. To add after the scheduling API is connected. Needs: which calendar/scheduling service (e.g. Google Calendar, Cal.com, Calendly), the API key in Vercel, and who hosts the meetings. Then the "Get a free consultation" buttons can open the booking flow instead of the contact form.

- [ ] **Send form emails from the website** (so contact messages and job applications arrive straight in the inbox, instead of opening the visitor's mail app). Needed from the ciylo.com domain owner:
  1. **A company account at resend.com** (the free tier covers 3,000 emails a month), created with a company email rather than a personal one. Either add us to the team, or do steps 2–4 yourself.
  2. **Add `ciylo.com` as a domain in Resend, then add the 3 DNS records it shows** (one DKIM TXT at `resend._domainkey`, plus an MX and an SPF TXT on the `send` subdomain) in **GoDaddy → ciylo.com → DNS**. ciylo.com's DNS and mailboxes are both at GoDaddy (`domaincontrol.com` / `secureserver.net`).
     - These are **new records only**. Don't change or delete the existing MX records or the root `v=spf1 include:secureserver.net -all` record, and don't add a second SPF record on the root. The current GoDaddy mailboxes keep working exactly as before.
     - The domain's DMARC policy is `p=reject`, so mail is only delivered once Resend shows the domain as **Verified** (DKIM passing). Unverified sends would be rejected by recipients.
  3. **An API key** (Resend → API Keys, "Sending access", limited to ciylo.com). Add it as `RESEND_API_KEY` in **both** Vercel projects (Hamza's production project for www.ciylo.com, and the dev project) under Settings → Environment Variables. Never send the key in chat or email.
  4. **Addresses to use:**
     - _From:_ the address emails come from, e.g. `website@ciylo.com`. It doesn't need a real mailbox. Replies go straight to the visitor.
     - _Contact enquiries to:_ which inbox, e.g. `noraiz@ciylo.com` or a new `hello@ciylo.com`.
     - _Job applications to:_ which inbox, e.g. `careers@ciylo.com` or `hr@ciylo.com`. Make sure that inbox exists in GoDaddy.
  5. **Applications: decide the format.** /careers currently only has an "Open application" email link and no form. Should we add an application form with a CV upload (PDF, up to 5 MB, attached to the email)? CVs are personal data, so the privacy page will need a line on how long they are kept.
  6. _(Optional)_ **Spam protection:** a hidden honeypot field and rate limiting need nothing from you. For stronger protection, create a free Cloudflare Turnstile widget for ciylo.com and send the site key. The secret key goes in Vercel as `TURNSTILE_SECRET_KEY`.

  Once 1–4 are done, we'll switch the forms to send on the server, show a "sent" confirmation, and keep the mailto link as a fallback if sending fails.
- [ ] **Review every contact option** (after the email setup is live): go through each way to reach Ciylo on the site and decide what stays, what changes and where each one sends. That covers:
  - the contact form on the home page and /contact
  - the email links on /contact, the home page, the footer, /careers, /privacy and /terms, plus the leadership cards on /about
  - the phone number and the WhatsApp button
  - the "Book a visit" button and the Google Map on /about
- [ ] **Cookie tracking** (later): pick the tracking tools (e.g. GA4, Meta Pixel, LinkedIn Insight). We'll then add a cookie consent banner that loads trackers only after the visitor accepts, and update /privacy with a cookie section. Decide together with Analytics below.
- [ ] **Check production settings**: ask Hamza to confirm `NEXT_PUBLIC_SITE_URL=https://www.ciylo.com` is set in his Vercel project and `NEXT_PUBLIC_ALLOW_INDEXING` is not.
- [ ] **Analytics**: say whether you want Vercel Web Analytics, GA4 or neither. The privacy page needs updating if analytics are added.
- [ ] **Email to show publicly**: confirm whether a general inbox (for example hello@ciylo.com) should replace noraiz@ciylo.com on the site.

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
