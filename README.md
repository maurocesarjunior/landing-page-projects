<div align="center">

# Nexus — Landing Page Template

**A modern, accessible, zero-dependency landing page starter built with vanilla HTML, CSS & JavaScript.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=for-the-badge)](https://github.com/your-username/landing/pulls)

<br/>

> **No frameworks. No build steps. No dependencies.**
> Clone it, customize it, ship it.

<br/>

<img width="1920" height="936" alt="image" src="https://github.com/user-attachments/assets/0a721787-34bc-4067-942a-1e15a0adf920" />


</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Nexus** is a professional, production-ready landing page template designed to work for any service-based business — agencies, SaaS products, consultancies, startups, and freelancers. It ships as pure static files: no npm install, no bundler, no framework overhead. Open a browser and it just works.

The template includes three fully-built pages with consistent design, smooth scroll-triggered animations, a validated contact form, and a complete design system via CSS custom properties — all in under **90 KB** of source code.

<div align="center">

| Pages | Components | Total Size | Dependencies |
|:-----:|:----------:|:----------:|:------------:|
| 3 | 20+ | ~87 KB | 0 |

</div>

---

## Features

### UI & Animations
- **Scroll-triggered fade-up animations** via `IntersectionObserver` — performant, no layout thrashing
- **Staggered entrance delays** (`.delay-1` → `.delay-5`) for sequenced reveals
- **Animated stat counters** — numbers count up from zero on first viewport entry
- **Glass morphism** metric cards in the hero section
- **Gradient text** and radial gradient backgrounds throughout
- **Hover lift effects** on all interactive cards

### Navigation
- Sticky header that responds to scroll depth
- Active link highlighting with animated underline
- Hamburger menu with smooth slide-in overlay for mobile
- Accessible `aria-expanded` state management

### Contact Form
- Real-time field validation (blur + input events)
- Email pattern matching, min-length checks
- Sanitized output (XSS-safe `textContent` escaping)
- Inline error messages with `aria-describedby` linkage
- Success confirmation state after submission

### Responsive Layout
- Mobile-first approach across all three pages
- Three breakpoints: `1024px`, `768px`, `480px`
- Hero visual hides on tablet/mobile to keep focus on copy
- Touch-friendly tap targets and full-width CTAs on small screens

---

## Pages

### `index.html` — Home

<div align="center">

![Home Page](https://placehold.co/900x500/0f172a/ffffff?text=Home+—+Hero+%2B+Stats+%2B+Services+%2B+Testimonials&font=raleway)

</div>

| Section | Description |
|---------|-------------|
| **Hero** | Full-width dark hero with gradient headline, dual CTAs, and animated metric cards |
| **Stats** | Four animated counters (clients, retention rate, years, projects delivered) |
| **Services** | Six service cards in a responsive grid with icon badges |
| **Testimonials** | Three client testimonials with star ratings |
| **CTA** | Mid-page conversion banner with gradient background |
| **Footer** | Full footer with site links, social icons, and company info |

---

### `about.html` — About

<div align="center">

<img width="1920" height="936" alt="image" src="https://github.com/user-attachments/assets/202f8941-92cb-45c3-934b-b9320639442f" />


</div>

| Section | Description |
|---------|-------------|
| **Page Hero** | Consistent dark hero header with page title and breadcrumb |
| **Story** | Two-column layout with SVG illustration and experience badge |
| **Values** | Six company values in an icon-driven grid |
| **Team** | Four team member cards with role labels and colored avatars |
| **CTA** | "Ready to grow?" conversion section |

---

### `contact.html` — Contact

<div align="center">

<img width="1920" height="936" alt="image" src="https://github.com/user-attachments/assets/b3658f50-0b3d-49dc-8ea3-d9bab8213cab" />


</div>

| Section | Description |
|---------|-------------|
| **Page Hero** | "Let's talk?" heading with supporting copy |
| **Contact Form** | Validated form with name, email, phone, subject, and message fields |
| **Contact Info** | Phone, email, address, and business hours cards with direct action buttons |
| **FAQ** | Four frequently asked questions in an accordion-style layout |

---

## Tech Stack

```
HTML5          Semantic markup, ARIA attributes, proper landmark roles
CSS3           Custom properties, Grid, Flexbox, animations, media queries
JavaScript     Vanilla ES6+ — IntersectionObserver, form validation, DOM API
```

No build pipeline, no transpiler, no package manager required. The entire project is a static site that can be served from any web server, CDN, or file host.

---

## Design System

All design tokens live in `:root` inside `css/styles.css`, making global reskins a single-file edit.

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#6366f1` | Buttons, links, active states |
| `--primary-dark` | `#4338ca` | Hover states |
| `--primary-light` | `#e0e7ff` | Backgrounds, badges |
| `--accent` | `#f59e0b` | Highlights, star ratings |
| `--success` | `#10b981` | Form success, positive indicators |
| `--error` | `#ef4444` | Validation errors |
| `--dark` | `#0f172a` | Page backgrounds, hero |

### Typography

System font stack — no external font requests, zero render-blocking:

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, sans-serif;
```

Scale from `--text-xs` (0.75 rem) through `--text-6xl` (3.75 rem).

### Spacing

Thirteen tokens from `--space-1` (0.25 rem) to `--space-24` (6 rem) keep rhythm consistent across all components.

### Shadows & Radius

Four shadow levels (`shadow` → `shadow-xl`) and four radius options (`sm` 6 px → `full` 9999 px) cover every surface in the design.

---

## Getting Started

No installation required.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/landing.git
cd landing

# 2. Serve it locally (pick any option)
python3 -m http.server 8000
# or
npx serve .
# or
php -S localhost:8000

# 3. Open in your browser
open http://localhost:8000
```

That's it. Edit the HTML files directly to replace placeholder content with your own.

---

## Project Structure

```
landing/
├── index.html          # Home page
├── about.html          # About / team page
├── contact.html        # Contact form + info page
├── css/
│   └── styles.css      # Complete design system (~28 KB)
├── js/
│   └── script.js       # All interactive behavior (~6 KB)
└── assets/
    ├── images/         # Drop page images here
    └── icons/          # Drop icon files here
```

---

## Customization

### 1. Brand Colors

Open `css/styles.css` and update the three primary tokens:

```css
:root {
  --primary:       #6366f1;  /* ← your brand color */
  --primary-dark:  #4338ca;  /* ← darker shade for hover */
  --primary-light: #e0e7ff;  /* ← tint for backgrounds */
}
```

### 2. Company Name & Copy

Search and replace `Nexus` across all three HTML files. Every heading, meta description, and footer reference will update in one pass.

### 3. Stats

In `index.html`, find the stats section and update the `data-target` attribute on each counter element:

```html
<span class="stat-number" data-target="180" data-suffix="+">0</span>
```

### 4. Services / Team Cards

Each card is a self-contained `<div class="card">` block — duplicate, remove, or reorder them freely. The CSS grid reflows automatically.

### 5. Contact Details

Update phone, email, address, and WhatsApp link in `contact.html`. The WhatsApp CTA uses a standard `https://wa.me/` deep link.

### 6. Adding Pages

New pages inherit all styles by linking the same stylesheet:

```html
<link rel="stylesheet" href="css/styles.css">
<script src="js/script.js" defer></script>
```

Copy any existing page as a starting point, swap the content, and the nav + footer carry over automatically.

---

## Accessibility

This template is built with accessibility as a first-class concern:

- Semantic HTML5 landmarks (`<nav>`, `<main>`, `<section>`, `<footer>`)
- All interactive elements have visible focus states
- `aria-label`, `aria-expanded`, `aria-hidden`, `aria-describedby` used throughout
- Form errors are announced to screen readers via `role="alert"`
- Color contrast ratios meet WCAG AA requirements
- Images and icons include `aria-hidden="true"` where decorative

---

## Performance

| Metric | Value |
|--------|-------|
| Total page weight | < 90 KB |
| External HTTP requests | 0 |
| JavaScript frameworks | 0 |
| CSS framework overhead | 0 |
| Build step required | No |

Scroll animations use `IntersectionObserver` (no scroll event polling) and scroll listeners are registered as passive for maximum paint performance.

---

## Adapting for Different Projects

This template is intentionally generic. Here are common adaptations:

| Project Type | What to Change |
|---|---|
| SaaS product | Replace services grid with feature grid; add pricing section |
| Freelancer portfolio | Replace team section with solo profile; add case studies |
| Event / conference | Replace stats with event details; add schedule section |
| Restaurant / local business | Update contact info; replace services with menu/offerings |
| Startup | Keep hero as-is; replace testimonials with investor logos |

---

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'add: your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## License

[MIT](./LICENSE) — free to use for personal and commercial projects.

---

<div align="center">

Made with care · Built to ship · Easy to own

</div>
