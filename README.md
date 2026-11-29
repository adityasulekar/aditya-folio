# Aditya Sulekar — Developer Portfolio

A static, frontend-only Next.js personal portfolio for **Aditya Sulekar** (Full-Stack Developer), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, and React Icons.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (`prefers-reduced-motion` aware)
- **Icons**: `lucide-react` & `react-icons`

## Project Structure

```text
aditya-folio/
├── public/
│   ├── images/
│   │   └── spider.jfif
│   └── resume/
│       └── Aditya-Sulekar-Resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── animations/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── DiagonalMarquee.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── SkillIcon.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   ├── certifications.ts
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── personal.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── types/
│       └── portfolio.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment

Deploy directly to [Vercel](https://vercel.com/) with zero backend configuration required. Static assets (`public/images/spider.jfif` and `public/resume/Aditya-Sulekar-Resume.pdf`) are served directly from `public/`.
