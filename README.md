# Bhavin Panchal · Portfolio

Personal portfolio of **Bhavin Panchal**, Sr. Full Stack Developer (Vue.js, Nuxt.js, Node.js, Laravel) based in Mumbai, India.
Built with **Nuxt 4**. Includes a working contact form that emails enquiries over SMTP.

<!-- Add the live link here once deployed, e.g. **Live site:** https://bhavin-portfolio.vercel.app -->

[![LinkedIn](https://img.shields.io/badge/LinkedIn-panchal--bhavin-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/panchal-bhavin)
[![Upwork](https://img.shields.io/badge/Upwork-Hire%20me-14a800?logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~019dcf4dacab3ccf46)
[![GitHub](https://img.shields.io/badge/GitHub-Bhavin17041998-181717?logo=github&logoColor=white)](https://github.com/Bhavin17041998)

![Hero section, dark theme](docs/screenshots/home.png)

---

## Screenshots

### Hero
The landing view: name, role with a typewriter effect, quick links to LinkedIn, GitHub, Upwork and email, and key numbers (years of experience, projects delivered, repeat clients, reply time).

| Dark theme | Light theme |
|---|---|
| ![Hero, dark theme](docs/screenshots/home.png) | ![Hero, light theme](docs/screenshots/home-light.png) |

### Services
Four freelance offerings, each with a typical timeline and what is included: web app development, back end and APIs, front end with Vue.js / Nuxt.js / React, and fixing, upgrading or maintaining existing code.

![Services section](docs/screenshots/services.png)

### Selected work
Live client websites you can open (Vrisa India, PestPredators, VIKSAT), followed by case studies from employer roles, each with the problem, my role, the result and the tech used.

![Selected work section](docs/screenshots/work.png)

### Experience
An expandable timeline of roles. Total experience and each role's duration are calculated live from the dates.

![Experience section](docs/screenshots/experience.png)

### Technology stack
The tools I use, grouped by area. Highlighted tags are daily drivers. Clicking a skill highlights the projects that used it.

![Technology stack section](docs/screenshots/stack.png)

### Contact
A short brief form (name, email, what you need, timeline, notes, message). Submissions are emailed to me directly. If sending fails, the visitor gets the message text plus email and LinkedIn links, so no enquiry is lost.

![Contact section](docs/screenshots/contact.png)

### Mobile
Fully responsive, down to small phone screens.

<img src="docs/screenshots/mobile.png" alt="Mobile view of the hero" width="320">

---

## Features

- Six colour themes (light, dark, green, ocean, midnight, mono) plus auto, remembered between visits with no flash on load
- Scroll reveal animations, number counters and card spotlight effects, all turned off for visitors who prefer reduced motion
- Contact form backed by a Nuxt server route using Nodemailer, with input validation, a spam honeypot and per-IP rate limiting
- All content (profile links, projects, experience, skills, FAQ) lives in one file: [`app/data/site.ts`](app/data/site.ts)

## Tech stack

| Area | Used |
|---|---|
| Framework | Nuxt 4, Vue 3, TypeScript |
| Styling | Plain CSS with custom properties for theming |
| Email | Nodemailer over SMTP (Gmail App Password) |
| Hosting | Any Node.js host, e.g. Vercel, Netlify or a VPS |

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env    # then fill in your SMTP details
npm run dev             # http://localhost:3000
```

### Email settings (`.env`)

| Variable | Description |
|---|---|
| `NUXT_SMTP_HOST` | SMTP server, default `smtp.gmail.com` |
| `NUXT_SMTP_PORT` | `465` (SSL) or `587` (STARTTLS) |
| `NUXT_SMTP_USER` | The account that sends the email |
| `NUXT_SMTP_PASS` | For Gmail, a 16-character [App Password](https://myaccount.google.com/apppasswords) (needs 2-Step Verification) |
| `NUXT_CONTACT_TO` | Inbox that receives enquiries (defaults to `NUXT_SMTP_USER`) |

`.env` is git-ignored. Never commit real credentials.

## Build and deploy

```bash
npm run build
node .output/server/index.mjs
```

The contact form needs a server, so deploy as a Node app, not a static site (`npm run generate` / GitHub Pages will not send email).

**Vercel (recommended):** import this repository at [vercel.com/new](https://vercel.com/new), add the `NUXT_SMTP_*` and `NUXT_CONTACT_TO` variables under Environment Variables, and deploy. Every push to `main` redeploys automatically.

## Project structure

```
app/
  components/      One component per page section (Hero, Services, Work, ...)
  data/site.ts     All site content and links
  assets/css/      Global styles and themes
  plugins/         Scroll reveal, counters and other motion effects
server/
  api/contact.post.ts   Contact form endpoint (sends the email)
docs/screenshots/  Images used in this README
```

## Contact

Open to freelance and full-time opportunities.
[LinkedIn](https://www.linkedin.com/in/panchal-bhavin) · [Upwork](https://www.upwork.com/freelancers/~019dcf4dacab3ccf46) · bhavin17.panchal@gmail.com
