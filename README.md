# 3D Cyber Portfolio Template (Zero-Dependency / Worker-Ready)

A standalone, dark 3D interactive portfolio built with pure **HTML, CSS3D, Canvas, and ES6+ JavaScript** — zero frameworks, zero build step, and ready for **GitHub Pages** or **Cloudflare Worker** edge path rewriting.

Includes dual themes (**Obsidian Crimson & Gold** and **Black / White / Electric Blue**), 3D tilt cards with dynamic glare, a geodesic wireframe Canvas background, single-viewport HUD navigation, and a macOS-style interactive CLI terminal (`Ctrl+K`).

---

## Project Structure

```text
.
├── index.html   # Layout, static meta/brand labels, CSS3D cube, modals & Worker hook
├── style.css    # Dual theme tokens, glassmorphism UI, 3D animations & responsive rules
├── script.js    # Centralized DEFAULT_CONFIG, demo data, 3D Canvas engine & CLI shell
└── README.md    # Setup, customization & Cloudflare Worker guide
```

> **Quick run locally:** Open `index.html` directly in a browser, or run any static server (e.g., `python -m http.server 8080`) for clean hash routing and testing.

---

## Quick Start: Edit Once, Stay Consistent

Everything you need to customize falls into **3 places**. Follow this order so no demo brand name, link, or theme color leaks into production.

### 1. Central Data & URLs — `DEFAULT_CONFIG` in `script.js`

Most content is driven from a single object (`DEFAULT_CONFIG` at the top of `script.js`). Update these fields **once**:

| Key | Type | Purpose |
| :--- | :--- | :--- |
| `assetsBase` | `string` | Base URL for project preview images (`imagePath` appends to this) |
| `githubBase` | `string` | Base GitHub profile URL (`repoSlug` appends to this) |
| `projectsBase` | `string` | Base URL for live project demos (`demoSlug` appends to this) |
| `apiBase` | `string` | Base API endpoint for contact form (`POST <apiBase>/contact`) |
| `resumeUrl` | `string` | Direct CV link (automatically updates `#btn-resume` on load) |
| `useExternalAssets` | `boolean` | Keep `false` for pure demo mode; set `true` when `assetsBase` points to live images |
| `enableLiveFetch` | `boolean` | Keep `false` for mock contact submission; set `true` to send real `POST` requests |
| `defaultTheme` | `string` | `"crimson"` (Red/Black/Gold) or `"blue"` (Black/White/Electric Blue) |
| `profile` | `object` | `name`, `handle`, `role`, `location`, `email`, `bio`, `stats[]` |
| `socials` | `array` | Contact cards (`key`, `label`, `value`, `path`) |
| `projects` | `array` | Portfolio cards & modal details (`id`, `code`, `title`, `category`, `year`, `shortDesc`, `fullDesc`, `imagePath`, `repoSlug`, `demoSlug`, `tech[]`, `highlights[]`, `metrics[]`) |
| `skillGroups` | `array` | Categorized skill bars (`category`, `code`, `items: [{ name, level }]`) |
| `orbitTags` | `string[]` | Labels projected onto the rotating 3D skill sphere |
| `experience` | `array` | Timeline entries (`period`, `tag`, `role`, `org`, `desc`) |
| `certifications` | `array` | Side badges/credentials (`name`, `sub`, `year`) |

> **Keep `useExternalAssets` and `enableLiveFetch` set to `false`** while previewing on GitHub Pages with placeholder domains to avoid broken images or CORS errors in the console.

---

### 2. Static Strings Not Covered by `DEFAULT_CONFIG`

A few branding strings are hardcoded outside `DEFAULT_CONFIG`. Update them once so nothing still references the demo persona (`Alex Mercer` / `ALEX.CORE`):

**In `index.html`:**
- `<title>` and `<meta name="description">`
- Boot loader logo & metadata (`.boot-logo`, `.boot-meta`)
- Topbar brand name & version (`.brand-text`, `.brand-tag`)
- Status pill text (`.status-pill`) & Hero headlines (`.hero-gradient`, `.hero-outline`)
- 3D cube face labels (`.cube-face`) & floating badges (`.holo-badge` — note `42 PUBLIC` is static text)
- Terminal window titlebar (`.terminal-title`) and prompt label (`.term-prompt`)
- Font preconnect URL (`data-worker-link="font-origin"`): update `https://fonts.demo.example.com` to `https://fonts.googleapis.com` (or remove if self-hosting fonts)

**In `script.js`:**
- Terminal boot banner & `neofetch` output (`ALEX.CORE`, version string)
- Prompt prefix inside `executeCommand()` (`alex@core:~$ `)
- Optional: rename the `localStorage` key `"portfolio-demo-theme"` if you deploy multiple copies on the same domain

---

### 3. Colors & Theme Synchronization (`style.css` + `script.js`)

To change theme colors **without mismatching the 3D Canvas background**, update **both** files in sync:

| Theme Key | CSS Selector (`style.css`) | JS Object (`THEME_PALETTES` in `script.js`) |
| :--- | :--- | :--- |
| `crimson` | `[data-theme="crimson"]` (`--primary`, `--accent`, `--bg`, gradients) | `THEME_PALETTES.crimson` (`label`, `primaryRgb`, `accentRgb`, `whiteRgb`) |
| `blue` | `[data-theme="blue"]` (`--primary`, `--accent`, `--bg`, gradients) | `THEME_PALETTES.blue` (`label`, `primaryRgb`, `accentRgb`, `whiteRgb`) |

> **Theme cache note:** Switching themes stores the user's choice in `localStorage` under `portfolio-demo-theme`. If you change `defaultTheme` and don't see it take effect locally, clear site storage or test in a private window.

---

## Cloudflare Worker Integration (Path Rewriting)

The template supports **3 clean strategies** so you can keep the repository public with dummy URLs while your Cloudflare Worker injects real routes at the edge.

### Option A (Recommended): Inject `window.WORKER_OVERRIDES` into `#worker-config-hook`

In `index.html`, an empty `<script id="worker-config-hook">` tag runs right before `script.js`. Inject your live config there using `HTMLRewriter`:

```javascript
export default {
  async fetch(request, env) {
    const upstream = await fetch(request);
    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return upstream;

    const overrides = {
      assetsBase: "[https://cdn.example.org/assets](https://cdn.example.org/assets)",
      githubBase: "[https://github.com/your-org](https://github.com/your-org)",
      projectsBase: "[https://apps.example.org](https://apps.example.org)",
      apiBase: "[https://api.example.org/v1](https://api.example.org/v1)",
      resumeUrl: "[https://cdn.example.org/cv.pdf](https://cdn.example.org/cv.pdf)",
      useExternalAssets: true,
      enableLiveFetch: true
    };

    return new HTMLRewriter()
      .on("script#worker-config-hook", {
        element(el) {
          el.setInnerContent(
            `window.WORKER_OVERRIDES = ${JSON.stringify(overrides)};`,
            { html: true }
          );
        }
      })
      .transform(upstream);
  }
};
```

> **Shallow-merge caveat:** `script.js` merges `window.WORKER_OVERRIDES` shallowly for top-level keys, and one level deep for `profile`. If you override array properties (`projects`, `socials`, `skillGroups`, `experience`, `certifications`, or `profile.stats`), always pass the **complete array**.

### Option B: Rewrite `data-worker-link` Attributes with `HTMLRewriter`

- **Static attributes in raw HTML** (rewritten directly by `HTMLRewriter`):
  - `font-origin`, `font-stylesheet`, `core-css`, `resume-pdf`, `core-js`
- **Dynamic attributes rendered by `script.js`** (not present in the initial HTML stream — use **Option A** or rewrite base URLs inside `script.js`):
  - `repo-<id>`, `demo-<id>`, `modal-repo-<id>`, `modal-demo-<id>`, `project-img-<id>`, `social-<key>`

> Note: On load, `script.js` sets `#btn-resume`'s `href` to `CONFIG.resumeUrl`. If you rewrite `resume-pdf` purely via `HTMLRewriter` without updating `resumeUrl` in `window.WORKER_OVERRIDES`, JS will overwrite it back to the default placeholder.

### Option C: Replace Placeholder Domains in Transit

All demo URLs consistently use four domains, making plain string replacement straightforward if you prefer text-based rewriting:
- `https://assets.demo.example.com`
- `https://github.com/demo-alex-mercer`
- `https://apps.demo.example.com`
- `https://api.demo.example.com/v1`

---

## Contact Form API Contract

When `enableLiveFetch` is set to `true`, submitting the contact form sends:

- **Method & URL:** `POST <apiBase>/contact`
- **Headers:** `Content-Type: application/json`
- **Body:**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Collaboration",
  "message": "Hello from the portfolio uplink.",
  "ts": "2026-12-19T12:00:00.000Z"
}
```

Any `2xx` response marks the transmission successful; non-`2xx` responses display the HTTP status code inline.

---

## Navigation, Shortcuts & CLI Commands

- **Section hashes:** `#home`, `#projects`, `#skills`, `#experience`, `#contact`
- **Keyboard shortcuts:**
  - `Ctrl+K` / `Cmd+K` — Toggle the interactive CLI terminal
  - `Esc` — Close terminal or project detail modal
  - `ArrowUp` / `ArrowDown` — Cycle terminal command history
- **Built-in CLI commands:** `help`, `whoami`, `projects`, `links`, `open <section>`, `theme <crimson|blue>`, `neofetch`, `date`, `clear`, `exit`

---

## Deployment Notes (GitHub Pages)

1. Push `index.html`, `style.css`, `script.js`, and `README.md` to your repository root.
2. Enable **Settings → Pages → Deploy from a branch** and select your main branch root (`/`).
3. All local asset references use relative paths (`./style.css`, `./script.js`), so the site works cleanly on both project subpaths and custom domains.

---

## Pre-Release Checklist

- [ ] Updated all URLs, `profile`, `socials`, `projects`, `skillGroups`, `experience`, and `certifications` in `DEFAULT_CONFIG` (or via Worker injection).
- [ ] Replaced static demo labels (`Alex Mercer`, `ALEX.CORE`, `AM.3D`, `42 PUBLIC`, `alex@core:~$`) in `index.html` and `script.js`.
- [ ] Fixed `font-origin` preconnect URL in `index.html` (or removed external font links).
- [ ] Synced `style.css` theme tokens with `THEME_PALETTES` in `script.js` if colors were changed.
- [ ] Verified `links` command inside the `Ctrl+K` terminal shows the final rewritten URLs.
- [ ] Tested the contact form with `enableLiveFetch: true` and confirmed CORS headers on the API endpoint.