# Codex Portfolio

A minimal personal portfolio with a blog powered by Next.js 14, Tailwind CSS, TypeScript, and MDX content.

## Features

- App Router layout with hero, capabilities highlight, and latest articles
- MDX-based blog posts with typed metadata and custom components
- Tailwind CSS styling with a dark, gradient aesthetic
- ESLint + Prettier + Jest and Testing Library for quick feedback loops

## Quickstart

> **Note:** Installing dependencies requires internet access. Configure your proxy if needed before running `npm install`.

```bash
npm install
npm run dev
```

Visit the development server at [http://localhost:3000](http://localhost:3000) once it boots.

## Scripts

- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm run start` – run the production server
- `npm run lint` – run ESLint against the `src` directory
- `npm run test` – execute unit tests with Jest

## Project Structure

```
.
├── public/             # Static assets
├── src/
│   ├── app/            # Next.js App Router entries
│   ├── components/     # UI components and tests
│   ├── content/        # MDX blog posts and metadata
│   ├── lib/            # Utilities for posts and formatting
│   └── mdx-components.tsx
└── tailwind.config.ts
```

Feel free to adapt the styling, posts, or structure to match your personal brand.
