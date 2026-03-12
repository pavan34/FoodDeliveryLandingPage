# Bella Onojie — Food Delivery App Landing Page

A pixel-accurate React landing page built entirely with AI, converted from a Figma design using the Figma MCP (Model Context Protocol) server and GitHub Copilot.

## How This Project Was Built Using AI

This project was created through an AI-driven workflow — from Figma design extraction to production-ready code — without manual coding.

### 1. Figma Design Extraction (MCP Server)

The **Figma Developer MCP** server (`figma-developer-mcp`) was configured in VS Code to give GitHub Copilot direct access to Figma file data:

```json
// .vscode/mcp.json
{
  "servers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp@latest", "--stdio"],
      "env": { "FIGMA_API_KEY": "<your-key>" }
    }
  }
}
```

Copilot queried the Figma API to extract:

- **Layout structure** — component hierarchy, positions, sizes
- **Colors & typography** — exact hex values, font families, weights, sizes
- **Assets** — SVG icons, PNG backgrounds, phone mockup images (downloaded via Figma image export endpoints)

### 2. Component Generation

Each section was built by Copilot by reading the Figma node tree and translating it to React + Chakra UI v3 components:

| Component     | What AI Generated                                                                 |
| ------------- | --------------------------------------------------------------------------------- |
| `Navbar`      | Logo + nav links with active state                                                |
| `Hero`        | Full-width background image with overlay, heading, CTA buttons, food illustration |
| `Features`    | Alternating image/text sections driven by a data array                            |
| `DownloadCTA` | Background image CTA with overlay and store buttons                               |
| `Footer`      | Logo, social icons, copyright                                                     |

### 3. Design Token Extraction

AI consolidated ~50+ hardcoded values into a centralized token system:

- **`colors`** — brand, text, background, shadow palettes
- **`textStyles`** — h1–h4, button, caption presets matching Figma's type scale
- **`space`** — 6-step spacing scale (xs → 2xl)
- **`radius`** — border-radius scale (sm, lg)
- **`layout`** — page widths as percentages via `pct()` helper (relative to 1440px canvas)
- **`pct()`** — converts Figma px values to viewport-relative percentages

### 4. Responsive Design

AI added a 3-tier responsive breakpoint system:

|            | Mobile (`base`)      | Tablet (`md`: 768px)         | Desktop (`lg`: 1024px)      |
| ---------- | -------------------- | ---------------------------- | --------------------------- |
| Layout     | Stacked, flow-based  | Side-by-side, intermediate   | Full Figma design           |
| Typography | Scaled down          | Mid-size                     | Original Figma sizes        |
| Hero       | No food illustration | No food illustration         | Absolute-positioned overlay |
| Features   | Stacked vertically   | Side-by-side, smaller images | Full-size images            |

### 5. Iterative Refinement

Multiple rounds of AI-assisted fixes:

- Pixel-perfect alignment adjustments based on visual comparison
- SVG viewBox cropping to remove shadow padding from phone mockups
- Button style consistency across Hero and CTA sections
- Z-index fixes for overlapping elements

## Tech Stack

| Technology    | Version | Purpose                                |
| ------------- | ------- | -------------------------------------- |
| React         | 19.2    | UI framework                           |
| TypeScript    | 5.9     | Type safety                            |
| Vite          | 7.3     | Build tool & dev server                |
| Chakra UI     | 3.34    | Component library & responsive styling |
| React Router  | 7.13    | Client-side routing                    |
| Framer Motion | 12.35   | Animation support                      |

## Project Structure

```
app/
├── public/images/          # Figma-exported assets (SVG, PNG)
├── src/
│   ├── components/         # UI components (Navbar, Hero, Features, etc.)
│   ├── constants/
│   │   └── design-tokens.ts  # Centralized colors, fonts, spacing, layout
│   ├── pages/
│   │   └── LandingPage.tsx   # Main landing page
│   ├── App.tsx             # Root with routing & ChakraProvider
│   ├── theme.ts            # Chakra UI v3 custom theme
│   └── main.tsx            # Entry point
└── package.json
```

## Getting Started

```bash
# Install dependencies
cd app && npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Figma Source

Design: [Food Delivery App UI Kit (Community)](https://www.figma.com/file/I0nsk1KFUdiBAgTI5g6zIi)

## Key AI Decisions

- **Chakra UI v3** — Chosen for its responsive object syntax (`{{ base, md, lg }}`) which eliminates media query boilerplate
- **Design tokens over CSS variables** — TypeScript `as const` objects give autocomplete and compile-time safety
- **`pct()` helper** — All widths derived from Figma's 1440px canvas, making global rescaling a single constant change
- **Data-driven components** — Features, nav links, social icons, and buttons are all rendered from arrays, not hardcoded JSX
- **No unnecessary wrappers** — Layout achieved through Chakra's Flex/Box props directly, avoiding extra DOM nodes
