# MD Reader

Feed in **any markdown file** and get back a designed **SaaS landing page** — hero, feature cards, stat counters, charts, testimonials, and a CTA, laid out automatically. Then publish it: per-note pages, SEO, social images, one-command deploy.

## Read locally (zero install)

**Double-click `index.html`**, then:
- **Open folder** (Chrome/Edge), **drag & drop** `.md` files/folders, or **Pick files** (any browser).
- `showcase.md` exercises every generated component; `sample.md` is a calmer example.

## The markdown drives the design

Add optional **frontmatter** to control the look — colors and branding come from the file:

```markdown
---
title: Shipdocs — beautiful docs
brand: Shipdocs
accent: "#6d4aff"      # primary color; everything recolors to match
accent2: "#ec4899"     # chart palette / gradient secondary
theme: dark            # light | dark
cta: Start free        # hero button label
ctaLink: https://...   # hero button link
description: ...        # used for SEO / social preview
---
```

Everything else (sections, cards, stats, charts, quotes, CTA) is inferred from the content.

## Publish it

```bash
npm run build      # generates docs/ : per-note pages + manifest + content
npm run preview    # build + open a local server
```

### Deploy to Vercel (recommended — gets OG images)

```bash
npm run deploy            # production
npm run deploy:preview    # preview URL
```

Set your live URL once so share links are absolute:

```bash
vercel env add SITE_URL   # e.g. https://your-notes.vercel.app
```

What you get:
- **A page per note** at `/<slug>` — its own shareable URL.
- **SEO + social meta** — title, description, Open Graph + Twitter tags on every page.
- **Auto OG images** — `/api/og` renders an on-brand 1200×630 preview (accent, brand, title) so links unfurl with a picture in Slack, X, LinkedIn, etc.

### Or GitHub Pages

Push the repo → Settings → Pages → Source: **GitHub Actions** (see `.github/workflows/deploy.yml`). Text meta works; OG images need Vercel (no serverless functions on Pages).

## Share a single page

- **⬇ Export** (top bar): one self-contained `.html` — styling, highlighted code, and charts (as images) baked in. Works offline.
- **🖨 PDF** (top bar): print-tuned layout → save as a clean PDF.

## Generated components

| You write… | You get… |
| --- | --- |
| `# Title` + intro paragraph | Hero with pill, subtitle, CTA |
| `**Feature.** description` bullets / `###` groups | Feature-card grid with auto icons |
| `**42%** label` bullets | Animated stat counters |
| A numeric table | A themed bar chart |
| `> quote` + `— Author` | Testimonial cards with avatars |
| A closing "get started" section | Gradient CTA band |
| Anything else | Clean prose section bands |

## Shortcuts

| Key | Action |
| --- | --- |
| `⌘B` | Toggle sidebar |
| `⌘K` | Search notes |
| `j` / `k` | Next / previous note |

## Notes

- `build.js` has **no dependencies**; `@vercel/og` is only used by the deployed OG image function.
- Rendering libraries load from a CDN (first load needs internet, then cached). Exported single files are self-contained.
- Folder picking uses the File System Access API (Chrome/Edge); other browsers use drag & drop or Pick files.
