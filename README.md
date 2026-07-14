# The SafeSpace Project

Frontend-only campaign site for a Philippine youth HIV-awareness presentation.

## Quick start

```bash
npm install
npm run dev
```

Presentation demo (deterministic Chika Check round):

```text
http://localhost:5173/?demo=1
```

Jump straight into games:

```text
http://localhost:5173/?demo=1#games
```

Offline check after build:

```bash
npm run build
npm run preview
```

## One-minute demo script

1. Open `/?demo=1` — hero mission path plays once (finite).
2. Click **Explore SafeSpace**.
3. Open **Games** — Chika Check presentation round (3 messages, ~15s).
4. From results, open **Testing & Care**, then **Back to the three paths**.
5. Scroll to the ending CTAs if time remains.
6. Use **Reset demo** (bottom-right) between rehearsals.

## Hub hashes

- `#testing` — Testing & Care
- `#games` — Games (Chika Check; Biyahe gated)
- `#stigma` — Learn How to Stop Stigma

## Poster asset

Place a high-resolution PNG at `public/campaign-poster.png`, then set `posterEnabled: true` in `src/data/content.ts`. Until then the poster section is omitted (no placeholder).

Validate any QR code on the poster before presenting.

## Biyahe

`SHOW_BIYAHE` in `src/data/content.ts` starts `false`. Flip to `true` only after touch, keyboard, reset, and mobile QA pass.

## Content notes

- Canonical sources live in `src/data/sources.ts`; reusable claim copy in `src/data/claims.ts`.
- Find Care is guidance + official directories — not a facility database. Do not invent services, costs, or verification statuses.
- The DOH CAR hubs URL is regional only (not nationwide).
- Never claims HIV is curable.
- Q4 2025: 4,277 new cases; 77% ages 15–34 (32% 15–24 + 45% 25–34) per DOH/SHIP surveillance PDF.
- No presenter names on the site.
- No accounts, analytics, maps, or personal health data collection.

## Pre-presentation checklist

- [ ] `npm run build` succeeds
- [ ] Phone, tablet, and laptop widths checked (no overflow at 320px)
- [ ] Mobile: hub content appears directly under the chosen card
- [ ] Keyboard: hub toggles, Chika Space catch, skip link; closing hub restores focus
- [ ] `prefers-reduced-motion` shows completed mission path
- [ ] `?demo=1` Chika sequence is deterministic
- [ ] Closing Games hub resets Chika
- [ ] Poster QR validated (if poster enabled)
- [ ] Call-before-visiting notices visible in Testing hub
- [ ] Evidence library lists primary sources separately from privacy/disclaimer
