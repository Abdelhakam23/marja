<div align="center">

# 📚 Marja (مرجع)

**An Arabic, RTL component reference organized by industry. Preview each component, customize it, and copy production-ready code.**

[![Live](https://img.shields.io/badge/Live-marja--theta.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://marja-theta.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white)

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Components](#-components)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Reference](#-api-reference)
- [Adding a Component](#-adding-a-component)
- [Deployment](#-deployment)

---

## 📌 About

**Marja** is a reference library of 40 interactive UI components, grouped into five industries: store, clinic, real estate, restaurant and education. Every component is a real, working piece of interface with Egyptian-dialect Arabic copy, not a static mockup.

Each component page shows a live preview and gives you the code to take with you.

- Every industry has its own structurally different navbars and patterns, not one design reskinned five times.
- The preview runs the component's real behavior: carts, pickers, sliders, quizzes, timers.
- Code is generated on the server for the exact look you picked.

---

## ✨ Features

- **Live preview** in a framed viewport, with a desktop and mobile switch.
- **Dark and light** themes per component.
- **Customization panel**: accent color, button and card radius, and text size, applied to the preview and the generated code together.
- **Four code tabs**: HTML, React, CSS and a complete standalone file, each with a copy button.
- **Real Tailwind output**: the CSS tab contains only the classes that component uses, compiled on the server.
- **"How to use" notes** on every component, including what to swap for your own data.
- **JSON API** for the catalog and the generated code.
- **RTL first**, using IBM Plex Sans Arabic.

---

## 🧩 Components

Eight components per industry.

| Industry | Slug prefix | Components |
| --- | --- | --- |
| Store | `store-` | mega menu, tab bar, product gallery, size picker, cart drawer, reviews, checkout steps, flash sale |
| Clinic | `clinic-` | sidebar, emergency bar, slot picker, doctor card, symptom checker, insurance check, queue tracker, appointments |
| Real estate | `re-` | search navbar, city navbar, filters, gallery, mortgage calculator, agent card, compare table, results |
| Restaurant | `rest-` | order navbar, floating navbar, menu, reservation steps, opening hours, dish builder, specials slider, branches |
| Education | `edu-` | search navbar, player navbar, curriculum, lessons, quiz, instructor, course filter, learning dashboard |

---

## 🛠 Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| UI | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 with CSS-variable design tokens |
| CSS pipeline | PostCSS with Autoprefixer |
| Server | Node.js route handlers |
| Hosting | Vercel |

---

## 🏗 Architecture

Components are authored once, as data. Each entry holds its markup, its behavior script and its metadata. Everything the site shows is derived from that single source.

```
data/*.ts  ──►  Preview route (iframe)     live, interactive render
           ──►  /api/code/[slug]           HTML, React, CSS or full file
           ──►  /api/css/[slug]            Tailwind CSS compiled for that markup
```

- Colors, radii and surfaces are CSS variables, so a theme, an accent or a radius change is a variable change and not a rewrite.
- The CSS route runs Tailwind's compiler on the server against the component's own markup and caches the result per component.
- The React export converts the markup to JSX and wraps the behavior script in an effect, so the snippet works when pasted.
- The preview lives in its own route group with its own layout, so site styles never leak into the component.

---

## 📁 Project Structure

```
app/
  (site)/              home, industry pages, component pages
  (preview)/preview/   isolated preview frame
  api/
    components/        catalog and single component
    code/[slug]/       generated code
    css/[slug]/        compiled CSS
components/            site UI (header, footer, preview, component view)
data/                  the 40 components, one file per industry
lib/                   tokens, code generation, CSS compiler, helpers
```

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

```bash
npm run build
npm run start
```

---

## 📡 API Reference

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/components` | Catalog of all components |
| `GET` | `/api/components/[slug]` | One component with its metadata |
| `GET` | `/api/code/[slug]` | Generated code for a component |
| `GET` | `/api/css/[slug]` | Tailwind CSS compiled for a component |

**Query parameters for `/api/code/[slug]`**

| Param | Values | Default |
| --- | --- | --- |
| `format` | `html`, `react`, `css`, `full` | `html` |
| `theme` | `d` (dark), `l` (light) | the component's own theme |
| `accent` | hex color, URL-encoded | theme accent |
| `btn` | button radius, for example `9999px` | `9999px` |
| `card` | card radius, for example `18px` | `18px` |

Example:

```bash
curl "https://marja-theta.vercel.app/api/code/store-flash?format=react&theme=l"
```

---

## ➕ Adding a Component

1. Add an entry to the industry file in `data/` with a `slug`, `title`, `tag`, `theme`, `desc`, `swap`, `html` and `js`.
2. Use the design tokens (`bg`, `tx`, `mu`, `ln`, `ac`, `bt`, `sk`, `rounded-btn`, `rounded-card`) instead of fixed colors.
3. Run `npm run dev` and open the component page to check the preview, both themes and all four code tabs.

---

## ☁️ Deployment

The app needs a Node.js runtime for the code and CSS routes, so it is hosted on Vercel. The Tailwind base stylesheet is included in those routes' bundles through `outputFileTracingIncludes` in `next.config.mjs`.
