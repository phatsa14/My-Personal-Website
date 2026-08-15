# Phatsa Phan Personal Portfolio

A modern single-page personal portfolio for Phan Phatsa, built with React, Vite, JavaScript, Tailwind CSS, Lucide Icons, and Framer Motion.

## Features

- Responsive single-page portfolio with smooth scrolling
- Sticky desktop navigation and animated mobile menu
- Light and dark mode with saved preference
- Data-driven projects, skills, experience, education, and goals
- Filterable project portfolio
- Animated experience and journey timelines
- Frontend-only contact form with a clear API integration comment
- SEO metadata, Open Graph tags, favicon, and accessible semantic layout

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Then open the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Where to Edit Your Information

- Name, email, social links, CV path, motto, and profile image: `src/data/site.js`
- Projects and GitHub/live demo links: `src/data/projects.js`
- Skills: `src/data/skills.js`
- Experience: `src/data/experience.js`
- Education and certificates: `src/data/education.js`
- Future goals: `src/data/goals.js`

## Profile Photo

The current profile image is:

```text
public/profile-placeholder.svg
```

To use your real photo, place it in `public/`, for example:

```text
public/profile.jpg
```

Then update `profileImage` in `src/data/site.js`:

```js
profileImage: '/profile.jpg',
```

## CV Download

The Download CV button already points to:

```text
public/Phatsa-Phan-CV.pdf
```

Add your real CV PDF using that exact filename. A text placeholder is included at:

```text
public/Phatsa-Phan-CV-PLACEHOLDER.txt
```

## Contact Form

The contact form is frontend-only in version 1. In `src/components/Contact.jsx`, replace the comment inside `handleSubmit` with a call to your future Laravel API, EmailJS, Formspree, or another email service.

Example future idea:

```js
await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Go to Vercel and choose "Add New Project".
3. Import your GitHub repository.
4. Use these settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click Deploy.

## Connect a Custom Domain on Vercel

1. Open your project in Vercel.
2. Go to Settings, then Domains.
3. Add your domain name.
4. Follow Vercel's DNS instructions.
5. Wait for DNS verification and SSL activation.

## Recommended Next Improvements

- Replace placeholder social URLs with your real accounts.
- Add your real profile photo and CV.
- Replace certificate placeholders with exact certificate names, dates, and organizations.
- Add real screenshots for each project.
- Connect the contact form to a Laravel API or email service.
