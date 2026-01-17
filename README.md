# Documentation Site

A beautiful, accessible internal documentation site built with Next.js, MDX, and Tailwind CSS.

## Features

- 📚 **Beautiful Reading Experience**: Notion-like typography optimized for reading
- 🧭 **Smart Navigation**: Left sidebar with collapsible sections, active highlighting
- 📱 **Mobile Responsive**: Drawer navigation on mobile and tablet
- ♿ **Accessible**: Keyboard navigation, focus management, ARIA labels, skip links
- 🎨 **MDX Components**: Callout, Definition, Divider components for rich content
- 🔍 **Build-time Indexing**: Fast, static site generation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Building

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── docs/
│   │   ├── layout.tsx          # Docs layout wrapper
│   │   ├── page.tsx            # Docs index page
│   │   └── [...slug]/
│   │       └── page.tsx        # Dynamic doc pages
│   ├── globals.css             # Global styles
│   └── layout.tsx              # Root layout
├── components/
│   └── docs/
│       ├── DocLayout.tsx        # Main layout component
│       ├── DocProse.tsx        # Typography wrapper
│       ├── Sidebar.tsx         # Desktop sidebar
│       ├── MobileNav.tsx       # Mobile drawer
│       ├── SkipLink.tsx        # Accessibility skip link
│       └── mdx/
│           ├── Callout.tsx     # Callout component
│           ├── Definition.tsx  # Definition block
│           ├── Divider.tsx     # Horizontal divider
│           └── index.tsx       # MDX component mapping
├── content/
│   └── docs/                   # MDX documentation files
├── lib/
│   └── docs/
│       ├── index.ts            # Doc indexing and utilities
│       └── types.ts            # TypeScript types
└── styles/
    └── globals.css             # Global styles
```

## Adding Documentation

### Create a New Document

1. Create a new `.mdx` file in `/content/docs/`
2. Add frontmatter with required fields
3. Write your content using Markdown and MDX components

### Frontmatter

Every MDX file must include:

```yaml
---
title: "Document Title"
description: "Brief description"
section: "Section Name"
order: 10
---
```

### Folder Structure

Documents can be organized in folders:

```
content/docs/
  getting-started.mdx
  core/
    ticket-core-properties.mdx
  clarifications/
    market-applicability-vs-dependency.mdx
```

The folder structure is reflected in the navigation sidebar.

## MDX Components

### Callout

```mdx
<Callout type="info" title="Tip">
This is an informational callout.
</Callout>
```

Types: `info`, `warning`, `success`, `note`

### Definition

```mdx
<Definition term="Term Name">
Definition text goes here.
</Definition>
```

### Divider

```mdx
<Divider />
```

## Styling

The site uses Tailwind CSS with custom typography settings. Typography is optimized for readability with:

- Max line width: 760px
- Comfortable line height: 1.65-1.75
- Consistent spacing rhythm
- System font stack
- Accessible focus states

## Accessibility

The site follows accessibility best practices:

- Semantic HTML landmarks
- Skip to main content link
- Keyboard navigation support
- Focus management in drawers
- ARIA labels and roles
- Screen reader friendly
- Reduced motion support

## Tech Stack

- **Next.js 14** (App Router)
- **MDX** for content
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **gray-matter** for frontmatter parsing

## License

Internal use only.
