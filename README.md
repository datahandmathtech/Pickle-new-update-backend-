# Indra’s Delicacy — Hospitality B2B Portal (Full-Stack Next.js)

Official B2B hospitality procurement web application for **Indra’s Delicacy** (operated by **Shree Jee Grah Udhyog**, Udaipur, Rajasthan).

## Stack & Architecture

- **Frontend:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Lenis + GSAP ScrollTrigger, Three.js interactive accents.
- **Backend API & Persistence:**
  - `POST /api/enquiries` — Zod-validated B2B hotel-supply enquiry capture with honeypot/timing anti-spam protection, per-IP rate limiting, atomic file persistence (`data/leads.json`), and optional SMTP notification hook (`nodemailer`).
  - `GET / PATCH /api/enquiries` — Lead pipeline retrieval & stage updates protected by `LEAD_ADMIN_SECRET`.
  - `/admin/leads` — Non-indexed internal pipeline viewer & CSV export (`noindex, nofollow`).
- **Build Output (`.next/` + `dist/`):** Configured with standard `.next/` output for Hostinger/Vercel compatibility (`Output directory: .next`) along with a mirrored `dist/` build directory.

## Local Development & Production

```bash
npm install
npm run typecheck
npm run build
npx next start -p 3010 -H 127.0.0.1
```

Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=true` (only on approved production launch), optional SMTP credentials, and `LEAD_ADMIN_SECRET`.
