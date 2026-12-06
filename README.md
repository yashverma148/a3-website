# A3 Web & Software Services: React website

React 18 + Vite, React Router, GSAP and Framer Motion. Plain CSS split into files (no Tailwind).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the build locally
```

Needs Node 20 or 22+ (React Router 7 requires Node 20; Vite 6 does not support Node 21).

## Pages (URLs match the old site)

`/` Home · `/about` · `/services` · `/projects` · `/team` · `/career` · `/contact`

For hosting, every path must fall back to `index.html`. `public/_redirects` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel) already do this.
If your host cannot rewrite URLs, switch `BrowserRouter` to `HashRouter` in `src/main.jsx`.

## Folder structure

```
src/
  main.jsx                 entry (Router + MotionProvider)
  App.jsx                  layout, routes, page transition (Framer Motion)
  data/content.js          shared brand, navigation, homepage, statistics, and footer copy
  data/about.js             About page copy, mission, vision, process, and principles
  data/careers.js           Career page copy, roles, application, and hiring process
  data/contact.js           Contact details, form copy, service options, and FAQs
  data/projects.js          project cards, filters, industries, and project-page copy
  data/services.js          service cards, details, deliverables, and service-page copy
  data/team.js              supplied leaders and core members; add only confirmed profiles
  context/MotionContext    reduce-motion state + on-page toggle
  hooks/                   useInView, useScramble, usePageTitle
  lib/supabase.js          optional browser client for the inquiry inbox
  components/
    admin/                 admin route guard
    layout/                Header, Footer
    ui/                    Reveal, SectionHead, WordStagger, CountUp, GooButton,
                           GooFilters (SVG liquid filters), Logo, Ripple, ServiceIcon, SocialLinks, MotionToggle
    sections/              Home sections plus service, project, career, about, team,
                           and contact page sections
  pages/                   site pages plus admin login and inquiry inbox
  styles/                  tokens, base, header, buttons, hero, animations, services,
                           services-page, projects, about, career, team, contact,
                           admin, cta-footer, responsive
supabase/schema.sql        inquiry table, validation, grants, and row-level security
```

## Animations kept from the original build

- Liquid: goo blobs + mouse-following blob (hero), gooey buttons, liquid fill on service cards, warp distortion on project images, click ripple, circular mobile menu
- Typography: Scramble Decode, Mask Rise, Outline to Fill, Tracking Expand, Word Stagger + Blur In, Marker Highlight, Squiggle Underline, Number Count-up, Zoom Punch, RGB Glitch
- Page transitions (Framer Motion), hero logo tilt and drift (GSAP), category marquee
- Respects `prefers-reduced-motion`; visitors can override with the "Motion" pill (bottom-left)

## Secure inquiry admin

The contact form and career application form store submissions in Supabase. The admin inbox is available at `/admin/login`; it uses Supabase Auth, and database row-level security restricts reading and status updates to users whose server-managed `app_metadata.role` is `admin`. Public website visitors can insert validated inquiries only; they cannot read or change records. The Supabase service-role key is not used in the browser.

To connect a Supabase project:

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project's API settings. These are the public client values; never put a service-role key in a `VITE_` variable.
3. In Supabase Auth, create the admin user and disable public sign-ups. Then replace the email in the commented SQL at the bottom of `supabase/schema.sql`, run that statement, and sign in again so the admin role is included in the session.
4. Set the same two public environment variables in the production host (for example, Vercel), then redeploy.

Until Supabase is configured, form submissions explicitly report that they were not saved; the prefilled email/WhatsApp fallback remains available. Website contact inquiries and career applications appear in the same paginated admin inbox. Messages sent directly through external WhatsApp or email are not captured by the website.

## Things still to supply

- Brand logo: supplied A3 logo is used from `public/images/a3-logo.png`
- Project cards use concept illustrations; replace these with supplied project screenshots in `ProjectArtwork.jsx`
- Reception photo: replace the placeholder in `About.jsx`
- Yash Verma's supplied portrait is in `public/images/yash-verma.jpeg`; other unsupplied portraits use illustrated avatars until real photos are supplied
- Stats are the supplied values (10+, 5+, 4 months, 100%)
- Contact and career forms save to the configured Supabase inbox and retain pre-filled email/WhatsApp fallbacks
