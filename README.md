# Brainhunter — AI-Powered HR & Recruitment Platform

Official corporate web application for **Brainhunter India Pvt. Ltd.** (*"Building teams and dreams"*), built with React and Vite.

---

## Company Overview

**Brainhunter** is an AI-driven Human Resources and recruitment organization with **21+ years of industry expertise**, delivering transformative workforce and staffing solutions across **India, UAE, Oman, and the GCC region**.

By combining human insight with artificial intelligence, machine learning, and data intelligence, Brainhunter helps organizations source, verify, evaluate, and onboard top IT and enterprise talent faster and more securely.

- **Scale & Reach:** 21+ years of experience · 200+ enterprise clients worldwide · 250k+ candidate database · 2k+ placements
- **Core Services:** Permanent Recruitment (Direct Hire / FTE), Contract Staffing, Corporation-to-Corporation (C2C), Contract-to-Hire, Payroll Outsourcing, Compliance Outsourcing, Corporate Training, and Back-office Support
- **AI & Technical Capabilities:** Technical Round Interviews, AI-Powered Video Interviews, ATS Resume Screening, Candidate Identity Verification, and Deepfake Detection
- **Group Companies:** Brombeer IT Systems (UAE & GCC), Anchor IT (Oman), Ohara IT Solution (India), and Sarat IT

---

## Website Screenshots

### Home — Hero & Value Proposition
![Home Hero](docs/screenshots/home-hero.png)

### Home — About & Core Services
![Core Services](docs/screenshots/home-services.png)

### About Us
![About Us](docs/screenshots/about-page.png)

### Brainhunter App
![BH App](docs/screenshots/bh-app.png)

### Hiring Partnership & Technical Services
![Partnership](docs/screenshots/partnership.png)

### Contact Us & Interactive Map
![Contact Us](docs/screenshots/contact.png)

---

## Pages & Features

| Route | Description |
| :--- | :--- |
| `/` | Hero, client marquee, About intro, Core Services, Advanced IT Domains, animated Stats Band, Our Aspiration, 4-step Recruitment Process, Client Testimonials carousel, and Appointment CTA |
| `/about` | Company story, Trusted Partner highlights, *What Sets Us Apart* pillars, and Group Companies network |
| `/services` | Full HR service suite, *Why Partner with Brainhunter?* metrics, and consultation CTA |
| `/bh-app` | Brainhunter mobile platform showcase with Job Seeker and Employer features |
| `/partnership` | Technical interview services, partnership benefits, service regions, staffing models, and Web3Forms enquiry form |
| `/blog` | Expandable HR, GCC hiring, C2C, payroll, compliance, and AI recruitment insights |
| `/contact` | Direct phone/email/address cards, Web3Forms contact form, and embedded Google Maps location |

---

## Tech Stack

- **Frontend:** React 18, React Router v6, Vite 5
- **Icons:** Lucide React
- **Forms:** Web3Forms API (`EnquiryForm`)
- **Styling:** Custom responsive CSS (`src/index.css`) with mobile slide-out drawer navigation and GPU-accelerated scroll/hover animations (`src/components/common/Motion.jsx`)

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploy on Vercel

1. Push this repository to GitHub (`node_modules` and `dist` are git-ignored).
2. Import the repository in **Vercel → Add New → Project**.
3. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
4. `vercel.json` handles SPA rewrites so direct visits or refreshes on routes like `/about` and `/services` resolve cleanly.

---

## Contact & Socials

- **Website / Job Portal:** [portal.brainhunter.in](https://portal.brainhunter.in/)
- **Email:** career@brainhunter.in · rmg@brainhunter.in
- **Location:** 14/15, Ostwal Garden, Beverly Park, Mira Road East, Mumbai, MH 401107
- **Socials:** [LinkedIn](https://www.linkedin.com/company/brainhunter-recruiting/) · [Instagram](https://www.instagram.com/brainhunter.in) · [Facebook](https://www.facebook.com/people/Brainhunter/61586658984798/) · [X (Twitter)](https://x.com/brainhunter_in) · [YouTube](https://www.youtube.com/@Brainhunterindia)
