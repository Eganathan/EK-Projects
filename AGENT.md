# Hugo Projects Showcase

Personal project showcase at `https://projects.eknath.dev`, built with Hugo and the local `projectgrid` theme.

## Development

```sh
hugo server --renderToMemory --port 1315
hugo --minify
hugo new content/projects/project-name.md
```

The existing Pages workflow builds with Hugo 0.141.0 and deploys on pushes to `master`. Keep the child independently buildable. Pushing the parent Command Center does not publish this site.

## Content

Create Markdown files in `content/projects/`:

```yaml
---
title: "Project Name - Short explanation"
date: 2025-01-07
description: "A concise description of the project"
tags: ["kotlin", "android"]
status: "in-progress"
icon: "/img/project/logo.svg"  # optional, a square logo shown instead of the letter tile
thumbnail: "/images/project-thumb.jpg"  # optional
website: "https://project.example.com"  # optional
github: "https://github.com/username/repo"  # optional
demo: "https://demo.example.com"  # optional
download: "https://example.com/releases"  # optional
actions:  # optional
  - label: "API Docs"
    url: "https://example.com/docs"
    external: true
---

Project details start here. The template already supplies the page title.
```

Optional structured fields drive the "At a glance", Stack, Languages and "How it flows" blocks on a project page, and the stack chips, language bar and language filter on the homepage cards:

```yaml
ptype: "Web app"           # type label (not `kind`, which Hugo reserves)
period: "2025 – 2026"      # when it was active
source:                    # public repos link; private ones say so
  visibility: "public"     # public | private | none
  url: "https://github.com/user/repo"
  note: "Optional context"
stack:                     # grouped chips
  - group: "Frontend"
    items: ["React", "Tailwind CSS"]
languages:                 # bytes as reported by GitHub (gh api repos/OWNER/REPO/languages); bytes is optional
  - { name: "TypeScript", bytes: 190135 }
flow: ["Step one", "Step two"]   # simple 3-6 step flow, shown as a numbered timeline
```

For a flow with several actors, use `flowlanes` instead of `flow`; it renders as a swimlane diagram (one lane per actor, arrows between steps, `key: true` highlights a decision or check, `from` labels the hand-off into a lane). The component is `layouts/partials/project-flow.html` and works for any project:

```yaml
flowlanes:
  - lane: "Builder"
    note: "Console"
    steps:
      - { title: "Design", text: "Short detail" }
      - { title: "Publish", text: "Immutable version", key: true }
  - lane: "App"
    from: "Publishing creates the API"
    steps:
      - { title: "Call the API", text: "With a scoped key" }
```

Only claim what the repository shows: check the README and code, and keep private repositories un-linked. Put an architecture sketch in the page body.

Statuses: `live`, `in-progress`, `hold`, `archived`, `completed`, and `vision`. Filters are generated from the statuses actually used. Preserve existing status values unless the owner confirms a change; a stored `live` value is not independent evidence of current deployment.

The homepage uses the title before ` - ` as the compact card title and preserves the full title on detail pages. Search matches titles, descriptions, and tags. Action URLs are deduplicated and external links identify that they open a new tab. Put optional thumbnails in `static/images/`.

## Shared theme

The theme follows the shared cool neutral blue identity: blue accents, Manrope headings, DM Sans body type, quiet panels, and thin keylines. Dark is the default. Explicit preferences are shared across HTTPS eknath.dev subdomains through a one-year theme cookie, with localStorage fallback.

Edit shared files in `shared/site-theme/` in EK Command Center, then run `npm run theme:sync` there. `npm run theme:check` detects drift. Commit generated files in this repository so its standalone Hugo build keeps working.

Generated files (do not hand-edit):

- `themes/projectgrid/layouts/_default/baseof.html`
- `themes/projectgrid/static/css/ek-tokens.css`
- `themes/projectgrid/static/css/ek-theme.css`
- `themes/projectgrid/static/js/ek-theme.js`

Site-specific files:

- `layouts/index.html`, `layouts/_default/list.html`, and `layouts/_default/single.html` inside the theme.
- `layouts/partials/project-library.html` and `status-label.html`.
- `static/css/site.css` and `static/js/app.js`.

The shared shell provides navigation, footer, accessible theme controls, `/` to focus search, code copying, responsive tables, and print styles. No package installation, Bootstrap, or icon font is required. Manrope and DM Sans use Google Fonts with system-font fallbacks.

## Verification

Build with Hugo and check home, `/projects/`, tag pages, and representative detail pages. Exercise combined search/status filters, no-results/reset, dark/light persistence, optional actions and thumbnails, mobile overflow, and responsive video embeds. Content and CSS edits do not imply a live deployment.

`keel shot` has no network, so `tool` embeds appear as broken boxes: check those in a normal browser. It also crops widths under about 500 px; for a 390 px check, photograph (at width 500) a scratch page in the ignored `public/` folder that frames the local URL at 390 px.

## RSS feeds

`/index.xml` contains all published entries; section feeds are available at `/<section>/index.xml`. Complete rendered content is included in `content:encoded`, with summaries retained for readers that prefer them. Set `services.rss.limit` to a positive item count to limit feeds; `-1` keeps all entries. RSS links are available in the footer and feed discovery metadata.

`layouts/_default/rss.xml` is generated from Command Center's `shared/hugo/rss.xml`; edit the parent source and run `npm run theme:sync`. Keep this generated override committed so independent builds work. Existing JSON/search outputs and term feeds remain available.

Shared header/footer partials and the recent.json output are also generated by Command Center. Use builds and visual checks without adding tests; publication records live in Command Center.

Theme preference is implemented by generated js/ek-theme-preference.js (under the theme/static folder on Hugo sites). Load it before CSS. Dark is the default; an existing explicit choice is preserved. A valid ek-theme cookie on eknath.dev takes precedence over the per-origin local fallback. Switching theme writes only light/dark, with Domain=eknath.dev, Path=/, Max-Age=31536000, SameSite=Lax and Secure. Open pages resync on focus/visibility/pageshow. The cookie is only written on explicit theme selection. Other domains and localhost use localStorage only.

## Unified site header

The canonical component lives in Command Center shared/site-theme/header.html and ek-header.css. Theme sync generates it for Landing src/partials/header.html and the Hugo header partials, plus the same stylesheet in each public CSS folder. Do not hand-edit generated copies. Landing's build injects that partial, preserving its own page composition. Navigation is Home, Blog, Projects, QuickRef everywhere; only aria-current changes. Shared fixed grid sizing, always-reserved theme control and standardized root scrollbar prevent header movement between sites. Blog's local tools remain a separate secondary menu.
