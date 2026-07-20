# Digital Kangaroos Website

A modern, high-performance website for **Digital Kangaroos** - a Web Development & Software Company based in Ludhiana, India with a US office in Fremont, CA.

Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 (with custom CSS variables & animations)
- **Fonts**: Geist Sans/Mono (Google Fonts), Days One, Rajdhani
- **Linting**: ESLint 9 with Next.js config
- **Package Manager**: npm

---

## 📁 Project Structure

```
digik-website-next/
├── app/
│   ├── layout.tsx                 # Root layout with Geist fonts & Footer
│   ├── page.tsx                   # Homepage (composed of many sections)
│   ├── globals.css                # Global styles, Tailwind, custom animations
│   ├── footer.tsx                 # Footer component (client component)
│   ├── favicon.ico
│   ├── page.tsx                   # Homepage sections composition
│   ├── about/
│   │   ├── page.tsx               # About page composition
│   │   ├── start-stay.tsx
│   │   ├── how-got.tsx
│   │   ├── beleive-exit.tsx
│   │   ├── work-purpose.tsx
│   │   ├── principles.tsx
│   │   ├── people-behind.tsx
│   │   └── something.tsx
│   ├── all-services/
│   │   ├── page.tsx               # All Services page
│   │   ├── allinone.tsx
│   │   ├── dostslide.tsx
│   │   ├── core-service.tsx
│   │   ├── one-agency.tsx
│   │   └── something.tsx
│   ├── industrial-website-desgin/
│   │   ├── page.tsx               # Industrial Website Design page
│   │   ├── allinone.tsx
│   │   ├── allinonemarque.tsx
│   │   ├── industworldclass.tsx
│   │   ├── copy-one-agency.tsx
│   │   ├── five-stage.tsx
│   │   └── sector-design.tsx
│   ├── homepage/                  # Homepage section components
│   │   ├── mainhero.tsx           # Hero section with video
│   │   ├── your-factory.tsx
│   │   ├── ourlatest.tsx
│   │   ├── build-manu.tsx
│   │   ├── web-seo.tsx
│   │   ├── client-logo.tsx
│   │   ├── faq.tsx
│   │   ├── brif-rank.tsx
│   │   ├── general-agency.tsx
│   │   ├── testimonial.tsx
│   │   ├── kangaro.tsx
│   │   └── stalkus.tsx
│   ├── common-components/
│   │   └── last-second.tsx        # Shared CTA component
│   └── about/                     # About page components (mobile variants)
│       └── *.tsx (mobile variants)
├── public/
│   ├── *.svg, *.png, *.jpg        # Static assets (logos, images, icons)
│   ├── hero-video.mp4             # Hero background video
│   ├── shado.png                  # Testimonial background pattern
│   └── clientlogo/                # Client logo assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
└── AGENTS.md
```

---

## 🏗️ Pages & Sections

### Homepage (`/`)
| Section | Component | Description |
|---------|-----------|-------------|
| Hero | `mainhero.tsx` | Full-screen video background with animated text |
| Your Factory | `your-factory.tsx` | Manufacturing showcase |
| Our Latest | `ourlatest.tsx` | Latest projects showcase |
| Build Manufacturing | `build-manu.tsx` | Manufacturing capabilities |
| Web SEO | `web-seo.tsx` | SEO services section |
| Client Logos | `client-logo.tsx` | Client logo carousel |
| FAQ | `faq.tsx` | Accordion-style FAQ |
| Brief Rank | `brif-rank.tsx` | Ranking/stats section |
| General Agency | `general-agency.tsx` | Agency services overview |
| Testimonials | `testimonial.tsx` | Carousel testimonials |
| Kangaroo | `kangaro.tsx` | Brand mascot section |
| Stalk Us | `stalkus.tsx` | Contact/social section |

### About Page (`/about`)
- **Start Stay** - Company origin story
- **How We Got Here** - Timeline/history
- **Believe & Exit** - Mission & vision
- **Work Purpose** - Core values & methodology
- **Principles** - Design principles showcase
- **People Behind** - Team members
- **Something** - Additional content section

### All Services (`/all-services`)
- **All in One** - Full-service overview
- **Dot Slide** - Interactive service carousel
- **Core Services** - Core offerings grid
- **One Agency** - Agency model explanation
- **Something** - Additional services

### Industrial Website Design (`/industrial-website-desgin`)
- **All in One** - Industrial web solutions
- **Marquee** - Scrolling marquee
- **Industrial World Class** - Enterprise features
- **Copy One Agency** - Case study
- **Five Stage** - 5-stage process
- **Sector Design** - Industry sectors
- **Common CTA** - Shared CTA component

---

## 🎨 Design System

### Colors (CSS Variables)
```css
--background: #ffffff;
--foreground: #171717;
/* Brand Orange: #F4A31D */
/* Dark BG: #333333 */
/* Light BG: #F5F5F5 */
```

### Typography
- **Headings (h1-h4)**: `Days One` - uppercase, letter-spacing: -1px
- **Body/Text**: `Rajdhani` - weight 500, letter-spacing: -0.5px, uppercase
- **Monospace**: `Geist Mono`

### Custom Components (CSS Classes)
- **Buttons**: `.btn-group-link` - animated hover with arrow slide & background fill
- **Accordions**: `.accordifn`, `.hwgh-timeline-card`, `.mv-card` - CSS-only expandable cards
- **Marquee**: `.marquee`, `.dot-marquee-track` - infinite scroll animations
- **Testimonials**: `.ts-slide-card` - 3D carousel cards
- **Footer**: `.dk-footer` - 4-column responsive footer

### Breakpoints (Tailwind + Custom)
- Mobile: `< 768px`
- Tablet: `768px - 1250px`
- Desktop: `1250px - 1600px`
- Large Desktop: `> 1600px`

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
cd digik-website-next
npm install
```

### Development
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Build
```bash
npm run build
```

### Production Start
```bash
npm start
```

### Linting
```bash
npm run lint
```

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.6 | React framework (App Router) |
| `react` | 19.2.4 | UI library |
| `react-dom` | 19.2.4 | DOM renderer |
| `tailwindcss` | 4 | Utility-first CSS |
| `@tailwindcss/postcss` | 4 | PostCSS plugin |
| `eslint` | 9 | Linting |
| `eslint-config-next` | 16.2.6 | Next.js ESLint config |

---

## 🎯 Key Features

- **Component-based architecture** - Modular section components for each page
- **Custom CSS animations** - Hover effects, accordions, marquees, 3D carousels
- **Responsive design** - Mobile-first with custom breakpoints
- **Performance** - Next.js Image optimization, font optimization
- **SEO-ready** - Metadata API in layout.tsx
- **TypeScript** - Full type safety
- **Client components** - Footer, interactive elements use `'use client'`

---

## 📝 Customization

### Adding a New Homepage Section
1. Create component in `app/homepage/your-section.tsx`
2. Import and add to `app/page.tsx`
3. Add styles to `app/globals.css` (or use Tailwind classes)

### Adding a New Page
1. Create folder under `app/` (e.g., `app/new-page/`)
2. Add `page.tsx` composing section components
3. Add route automatically via App Router

### Styling
- Global styles: `app/globals.css`
- Component styles: Tailwind classes + custom CSS in globals.css
- CSS variables defined in `:root` for theming

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

---

## 📄 License

Private project - Digital Kangaroos. All rights reserved 2026.

---

## 👥 Contact

**Digital Kangaroos**  
Web Development & Software Company

- **India**: SCO-4, 1st Floor, Omaxe Royal Residency, Ludhiana, 142022
- **USA**: 48870 Eagle View Terrace, Fremont CA 94539
- **Phone**: +91 9814820845
- **Email**: INFO@DIGITALKANGAROOS.COM
- **Website**: [digitalkangaroos.com](https://digitalkangaroos.com)

---

Built with Next.js 16 • Deployed on Vercel