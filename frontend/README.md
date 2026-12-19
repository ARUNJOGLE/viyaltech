# Viyal Technologies — Frontend

React 19 + TypeScript + Vite 8. Frontend only: no backend, no tracking, fonts self-hosted.

## Run it (Docker)

```bash
docker compose up web                        # http://localhost:5173 (hot reload)
docker compose --profile qa run --rm qa      # Playwright checks → qa/screenshots, qa/report.json
docker compose --profile prod up --build     # nginx production build → http://localhost:8080
```

Dependencies live in a Docker volume, so there is no `node_modules` on the host.
To add a package: `docker compose run --rm --no-deps web npm install <pkg>`.

### Browser checks (`qa/check.mjs`)

Runs in the official Playwright image against the dev server. It covers:

- 9 routes × desktop/mobile × dark/light, with a full-page screenshot of each
- It fails on console errors, broken images, horizontal overflow, a missing `<h1>`, or a wrong theme
- Interactions: theme toggle + persistence, Ctrl+K palette, mega menu, service tabs (mouse + keyboard), mobile menu, contact-form validation, team bios

## Structure

```
src/
  data/          company.ts (verbatim site content), services.ts (4 practices + KnockDok)
  pages/         Home, Service (one template for all 4), KnockDok, About, Contact, 404
  components/
    home/        Hero + orbit, stats, marquee, service explorer, process, outcomes, …
    visuals/     Animated mini-scenes per practice (decorative, aria-hidden)
    layout/      Header + mega menu, footer, command palette, scroll progress
    contact/     Enquiry form (mailto), CTA section
    ui/          Reveal, Counter, PageHero, TeamGrid, ThemeToggle, Logo, …
  styles/        tokens.css (themes), base, layout, sections, visuals, pages
```

## Content rules

- **Company information** in `src/data/company.ts` and the SPM, App Dev and KnockDok parts of `services.ts` is copied **verbatim** from viyaltech.com. Do not reword it without business sign-off.
- **AWS Cloud** and **Cyber Security** copy is new and marked `draftCopy: true` in `services.ts`. Review it before launch.
- Numbers inside the practice visuals (payouts, log lines, IPs from the 203.0.113.0/24 documentation range) are illustrative, not client data.

## Theming

- `data-theme="dark" | "light"` on `<html>`. The tokens live in `styles/tokens.css`.
- The first visit follows the OS setting. After a toggle, the choice is saved in `localStorage` (`viyal-theme`).
- The toggle animates a circular reveal (View Transitions API) and falls back to an instant switch.
- Each practice has one accent colour: `--spm`, `--aws`, `--cyber`, `--app`. Components read `--accent`.
- **Logo:** the official file is a white wordmark and is used unmodified. In the light theme it is shown dark with a CSS filter (`--logo-filter`). If an official dark or colour logo exists, drop it in `public/brand/` and switch to it in `Logo.tsx`.

## Accessibility

- Skip link, landmarks, one `<h1>` per page, visible focus rings
- Keyboard: tabs (arrow keys, Home/End), palette (↑ ↓ Enter Esc), Esc closes menus
- `prefers-reduced-motion` turns off auto-rotation, marquee and reveal motion

## Contact form

There is no backend, so on submit the form validates the input, then opens the visitor's email app with the enquiry pre-filled and addressed to `contactus@viyaltech.com`.
To connect a real endpoint later, replace `deliver()` in `components/contact/ContactForm.tsx`.

## Deploying

`npm run build` outputs static files to `dist/`. The host must fall back unknown paths to `index.html` (client-side routing). `nginx.conf` already does this.
