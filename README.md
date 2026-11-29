# Portfolio — Personal Maintenance & Docs

Personal portfolio website built with React and Tailwind CSS, hosted on Vercel.

- **Live URL:** https://portfolio-eosin-omega-30.vercel.app/

---

## Tech Stack

- **Framework:** React 19 (`react-scripts` 5.0.1 / Create React App) + `react-router-dom` v7
- **Styling & UI:** Tailwind CSS v3, `lucide-react`, `react-toastify`, custom UI primitives in `src/components/ui/`
- **Contact Form:** [EmailJS](https://www.emailjs.com/) (`@emailjs/browser`)
- **Hosting:** [Vercel](https://vercel.com/)

---

## Local Setup & Commands

> **Node Version:** `22.19.0` (matches `buildspec.yml`)

Because this project uses **React 19** with `react-scripts` 5.0.1, install dependencies with `--legacy-peer-deps` to avoid peer dependency conflicts:

```bash
npm install --legacy-peer-deps
```

Or for a clean CI-style install:

```bash
npm ci --legacy-peer-deps
```

### Available Scripts

| Command | Purpose |
|---|---|
| `npm start` | Runs dev server at `http://localhost:3000` |
| `npm run build` | Creates production bundle in `build/` |
| `npm test` | Runs tests in watch mode |

---

## Environment Variables

| Variable | Used In | Purpose |
|---|---|---|
| `REACT_APP_MY_NAME` | `Hero.js`, `Navbar.js`, `Footer.js` | Display name (falls back to `"Mohammed Thayyab"`) |
| `REACT_APP_LINKEDIN_URL` | `Hero.js`, `Footer.js` | LinkedIn profile URL |
| `REACT_APP_BASE_URL` | `Navbar.js` | Base URL used to build the resume PDF link |

Environment files:
- `.env` — shared variables (`REACT_APP_MY_NAME`, `REACT_APP_LINKEDIN_URL`)
- `.env.development` — `REACT_APP_BASE_URL=http://localhost:3000`
- `.env.production` — `REACT_APP_BASE_URL=http://my-portfolio-thayyab.s3-website.eu-north-1.amazonaws.com`

> **Note:** `.gitignore` only ignores `.env*.local` files, so `.env`, `.env.development`, and `.env.production` are tracked in Git.

---

## EmailJS (Contact Form)

The contact form in `src/components/Contact.js` sends emails directly from the browser without a backend server using [EmailJS](https://www.emailjs.com/) (`@emailjs/browser`).

### How It Works
1. User submits the form (`name`, `email`, `subject`, `message`).
2. `handleSubmit` calls `emailjs.send(serviceId, templateId, templateParams, publicKey)`.
3. Success or error feedback is shown using `react-toastify`.

### Template Parameters Sent
Make sure the EmailJS template in the [EmailJS Dashboard](https://dashboard.emailjs.com/) uses these variable names:
- `{{name}}`
- `{{email}}`
- `{{subject}}`
- `{{message}}`

### Where to Update Keys / Template
Currently hardcoded inside `handleSubmit` in `src/components/Contact.js`:
- `serviceId`: `service_asgf98q`
- `templateId`: `template_5ltiieq`
- `publicKey`: `Rd0ThW3oRfq6F11_d`

If you switch email providers, edit the template, or rotate the public key in EmailJS, update these values in `src/components/Contact.js`.

---

## Content & Asset Map (Where to Update What)

| What to Update | File / Location | Notes |
|---|---|---|
| **Resume PDF** | `public/resume/Mohammed_thayyab_resume_full.pdf` | If you rename the file, update `openResume` in `src/components/Navbar.js` |
| **Hero / Bio / Specs** | `src/components/Hero.js` | `profileSpecs` array (role, experience, stack, location) and bio |
| **About Section** | `src/components/AboutMe.js` | Personal summary / highlights |
| **Work Experience** | `src/components/Experience.js` | Roles, timelines, bullet points |
| **Featured Projects** | `src/components/Projects.js` | Project cards, tech tags, links, images (`public/images/` or Unsplash URLs) |
| **Skills** | `src/components/Skills.js` | Skill categories & items |
| **Contact Info & EmailJS** | `src/components/Contact.js` | Email address, location, and EmailJS IDs |
| **Theme, Colors & Fonts** | `src/index.css`, `tailwind.config.js`, `public/index.html` | HSL CSS variables in `index.css`; Google Fonts, title & favicon (`/images/fav.png`) in `index.html` |

---

## Deployment (Vercel)

- Hosted on [Vercel](https://vercel.com/) at `https://portfolio-eosin-omega-30.vercel.app/`.
- **Build Command:** `npm run build` (output directory: `build`)
- **Install Command:** `npm install --legacy-peer-deps` (or `npm ci --legacy-peer-deps`)
- **Environment Variables:** Make sure `REACT_APP_MY_NAME`, `REACT_APP_LINKEDIN_URL`, and `REACT_APP_BASE_URL` (`https://portfolio-eosin-omega-30.vercel.app`) are set in Vercel Project Settings (or updated in `.env.production`).
- *(Legacy)* `buildspec.yml` in the repo root is from the previous AWS CodeBuild/S3 setup and is no longer used.

---

## Housekeeping Notes

- `public/images/png2jpg.zip` is currently in `public/images/` and gets copied into every production `build/` — safe to remove if no longer needed.
- `package.json` includes both `emailjs-com` and `axios` alongside `@emailjs/browser`, though `Contact.js` only uses `@emailjs/browser`.
