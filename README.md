# Aryav Pandey — DevOps Control Center Portfolio

A modern, premium portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Three Fiber.
The design is inspired by modern engineering dashboards, SaaS products, and DevOps control centers.

## Features

- Dark, matte dashboard-inspired styling
- Responsive mobile-first design
- Hero scene with subtle 3D depth and floating geometry
- Animated sections, smooth reveal effects, and progress indicator
- Interactive DevOps-themed terminal & deployment monitor
- Reusable component architecture
- GitHub Pages compatible build setup

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- React Icons
- React Three Fiber + Drei

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

## Deployment

Build output is generated in `dist/`.
For GitHub Pages, run:

```bash
npm run deploy
```

> Make sure your repository is configured for GitHub Pages, or use the `dist/` folder as the published source.

## Project Structure

- `src/components` — reusable UI sections and widgets
- `src/styles` — global Tailwind and custom styling
- `src/data` — shared content for skills, projects, and timeline

## Notes

- The portfolio is designed for clean, premium DevOps infrastructure presentation.
- Animations gracefully reduce on devices with prefers-reduced-motion.
- The design is optimized for fast load times and accessible, SEO-friendly structure.
