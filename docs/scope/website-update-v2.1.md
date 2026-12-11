# Tech Clear Website Update: Requirements and Scope (v2.1)

Source: `Tech_Clear_Website_Update_Requirements_v2.1.pdf` (same folder). Prepared for Ahmad (web developer) by Abdullah Rafiq (Founder), Dec 11, 2026. Replaces v1 and v2. **Go-live (Phase 1): Sat Dec 12, 2026.**

## Goal
Make techclear.org B2B-first (custom AI agents and automation for business owners), move the PM + AI Flagship Program to its own page, and send every lead to HubSpot.

| Decision | Meaning |
|---|---|
| Homepage is B2B | No `/b2b` page. B2B offer replaces the student-focused homepage. |
| Flagship on its own page | New `/bootcamp` with an interest form. Removed from homepage, banner and hero. |
| HubSpot for all leads | B2B inquiry form and Bootcamp interest form submit into HubSpot. Abdullah builds workflows. |
| Zoom discovery call | Calendly event "Free AI Discovery Call" replaces the old student intro-call link in every CTA. |

## Changes vs. the live site
- Replace hero/sections with the B2B structure; remove the "launching soon" banner.
- Nav: Services, How it works, About, FAQ, Bootcamp, plus primary button "Book a free call".
- Footer: same links, contact@techclear.org, Instagram (@Techclear.co), LinkedIn, copyright using "Tech Clear".
- Redirects: `/#bootcamp` and `/#waitlist` -> `/bootcamp`.
- Every discovery-call button -> `https://calendly.com/abdullah-r52/free-ai-discovery-call`, new tab, no redirect (30-min Zoom). Old intro-call link (`tech-clear-pm-ai-intro-call`) stays off the site.
- Replace contact form with HubSpot B2B inquiry form; confirm where the current form posts.
- Brand: "Tech Clear" (two words) in all copy. Canonical and Open Graph URLs = techclear.org (currently techclear.io).
- **Open question (Ahmad):** is live techclear.org the new Next.js build or an older page? Build in the production project and tell Abdullah which.

## Phase 1 (live by Sat Dec 12)
- B2B homepage from supplied copy: hero, proof strip, what we build, how it works, who it is for, DC Chamber block (facts only), About, FAQ, final CTA (every row marked Phase 1 in the table below). Note: the PDF bullet says "sections 1 to 4, 7, 9 and 10", but row 7 (Testimonials) is Phase 2 in the table; the table is treated as authoritative.
- New navigation, footer, "Tech Clear" copy fix
- Discovery-call buttons wired to the Zoom event
- HubSpot B2B inquiry form on homepage
- `/bootcamp` page with HubSpot interest form
- Redirects from old anchors; mobile + desktop QA
- Canonical URL, page titles and descriptions

## Phase 2 (the week after, ~2 weeks per Ahmad's note)
- Testimonials section (hidden until real entries exist)
- DC Chamber results (hidden until data supplied)
- Analytics events and section-level click tracking
- Social sharing image and sitemap update
- Lighthouse tuning (target 90+ mobile)

## Out of scope
Pricing/payments for B2B; student dashboard and Stripe changes; logo/brand-system changes; HubSpot follow-up workflows (Abdullah).

## Homepage spec (draft copy, pending Abdullah's approval)
Do not add figures, prices or claims not written here. Every section ends or sits beside the primary button **Book your free discovery call**.

| # | Section | Content | Phase |
|---|---|---|---|
| 1 | Hero | H: "Custom AI agents, built around how your business runs." Sub: "Tech Clear helps startups, small businesses and local businesses in the DMV automate the manual work that eats up their week, so you get your time back, spend less and make fewer mistakes." Buttons: "Book your free discovery call" (primary); "See how it works" (secondary, scrolls to section 4). | 1 |
| 2 | Proof strip | Three figures, labeled exactly: "10 DC Chamber of Commerce businesses", "250 students trained", "83% success rate." | 1 |
| 3 | What we build | Four cards: **Marketing agents** (content, newsletters and outreach that run on your voice and your schedule); **Proposal and quote agents** (turn a lead into a clear proposal in minutes instead of hours); **Automated workflows** (follow-ups, reporting and admin tasks that run without you); **Team training** (hands-on sessions so your people can use and maintain what we build). | 1 |
| 4 | How it works | 1 Discover: a free call to learn how your business runs and where your time goes. 2 Scope: we agree what to automate first and what it will take. 3 Build: we build and test your agents and workflows with you. 4 Hand off: we train your team and leave you with a system you can run. | 1 |
| 5 | Who it is for | Heading: "Built for businesses that are stretched thin." Startups, small businesses, solo entrepreneurs and local businesses in the DMV. Any business losing hours each week to manual processes that could be automated to give time back, cut costs and reduce human error. | 1 |
| 6 | DC Chamber engagement | Short factual block: Tech Clear delivered a four-lab, hands-on AI program for business owners in the DC Chamber of Commerce's small business program. Abdullah has permission to name the Chamber. Results and quotes added in Phase 2. | 1 / results 2 |
| 7 | Testimonials | Card grid: quote, name, title, business, logo, optional headshot. Hidden until at least three permissioned entries exist; when empty the section does not render. | 2 |
| 8 | About | Abdullah Rafiq, founder. Photo and short bio: 10+ years as Agile coach and Scrum Master, SAFe 6.0 Scrum Master and PMP certified, building AI solutions for business owners. Abdullah only. | 1 |
| 9 | FAQ | Cost: depends on scope, quoted after the discovery call. Timeline: depends on scope; proposal includes one. Technical skills: no. What to bring: your time and an honest picture of where your week goes. After the free call: we send a scoped proposal if there is a fit. | 1 |
| 10 | Final CTA | Heading: "Ready to get your time back?" Discovery-call button plus the HubSpot B2B inquiry form beside it. | 1 |

## `/bootcamp` spec
Move existing Flagship Program content from the homepage with light edits. **No price.**
- Hero: "PM + AI Flagship Program." An intensive 8-week program combining SAFe Scrum Master 6.0 certification with hands-on AI integration. Status line: launching soon, fully virtual, date to be announced.
- Cards (existing copy): 8-week curriculum, SAFe SSM 6.0, flexible delivery, career growth. Make delivery wording consistent (site says both fully virtual and in-person).
- "More ways to learn": certifications, workshops and events, one-on-one coaching (relocated from old What We Do).
- Interest form (HubSpot): first name, last name, email, phone, "What are you hoping to get from the program?" Confirmation: "Thanks, we will be in touch soon."
- Link back to homepage; same header and footer.

## Forms, HubSpot, Calendly
- Use HubSpot forms (embedded or Forms API) so each submission creates/updates a contact and can trigger workflows. Plain email forms do not meet the requirement.
- **B2B inquiry form:** first name, last name, work email, phone (optional), business name, business size (1-5, 6-20, 21-100, 100+), "What would you like to automate?" (free text), how did you hear about us. Hidden `lead_source = Website B2B inquiry`. On-page confirmation message.
- **Bootcamp interest form:** fields above. Hidden `lead_source = Website Bootcamp interest`.
- Spam protection on both forms. HubSpot notifies contact@techclear.org on each submission (Abdullah to confirm).

## Design and technical
- Brand: cobalt blue (~#211FFC), white, dark ink. Reuse existing components, spacing, fonts.
- Mobile first; test current iPhone, Android, desktop.
- WCAG AA contrast, keyboard-navigable forms, alt text.
- Privacy: no testimonial, name or logo without recorded written permission (data file fields: quote, name, title, business, logo, headshot, permission, visible).
- SEO: unique title/description per page; canonical URLs on techclear.org.
- Delivery: preview link before production; rollback copy of current site.

## Inputs and timeline
| Item | Owner | Needed by |
|---|---|---|
| Approve/edit draft copy | Abdullah | Fri Dec 11 |
| Connect Zoom to Calendly, switch on discovery event | Abdullah | Fri Dec 11 afternoon |
| Confirm Ahmad's HubSpot access; set up two forms + lead source field | Abdullah and Ahmad | Fri Dec 11 |
| Headshot and bio photo | Abdullah | Fri Dec 11 |
| Which project is production; where current contact form posts | Ahmad | Fri Dec 11 |
| Preview link for review | Ahmad | Fri Dec 11 EOD |
| Go-live (Phase 1) | Ahmad | Sat Dec 12 |
| Testimonials and Chamber results data | Abdullah | Phase 2 |

## Acceptance checklist
- [ ] Homepage leads with B2B hero; no student program content or banner
- [ ] Header/footer match spec; old anchors redirect to `/bootcamp`
- [ ] Every discovery-call button opens the Zoom event directly in a new tab
- [ ] B2B and Bootcamp forms each create a HubSpot contact with correct `lead_source`
- [ ] No pricing anywhere; "Tech Clear" is two words in all copy
- [ ] Testimonial and results sections absent while empty
- [ ] Works on mobile and desktop; canonical URLs point to techclear.org

---

## Addendum: Abdullah's Phase 1 content pack (email, Fri Dec 11, 1:22 PM)
Source files in this folder: `Phase1_content_and_context_email_2026-12-11.pdf`, `Tech_Clear_B2B_Service_Guide.png`. **This addendum supersedes the draft copy above wherever they differ.**

- **Copy:** final wording for What we build, Who it is for (plus optional example bullets), DC Chamber ("Proven with local business owners."), About ("Meet Abdullah Rafiq, founder of Tech Clear."), FAQ questions and answers. Implemented in `components/home/*`.
- **Tone:** clear, warm, plain English; benefits first; no jargon, no prices, no statistics other than the three in the proof strip.
- **Model engagement:** DC Chamber of Commerce Small Business Accelerator Program (SBAP): a four-lab AI program for 10 local business owners. Name used in text only (no logo, results or quotes until Phase 2).
- **/bootcamp:** includes the VSL (moves off the homepage); four phases (PM Essentials and Agile Fundamentals; SAFe 6.0 Deep Dive; AI Integration and Applied Execution; SSM Exam Prep and Capstone); **no prices and no dates anywhere**; form intro "Interested? Tell us a little about you and we will follow up."
- **Links:** Discovery call `https://calendly.com/abdullah-r52/free-ai-discovery-call` (new tab, direct). LinkedIn `https://www.linkedin.com/in/abdullahrafiq1`. Instagram `https://www.instagram.com/techclear.co`. Logo file: Google Drive link in the email (needs Abdullah's access; repo already has `public/assets/branding/1.png`).
- **Look:** cobalt #211FFC, white and dark ink; white wordmark on cobalt; the service-guide image is the visual reference (cobalt panel, four light step cards, clear call to action).
- **Discrepancy to confirm:** the service-guide image's QR/link says `calendly.com/abdullah-r52/new-meeting`, but the email says `free-ai-discovery-call`. The site uses the email's link.
- **Phase 2** (kick-off check-in around Dec 21): testimonials, DC Chamber results, analytics, social sharing images.
- HubSpot access will be sent separately by Abdullah (not in the email).
