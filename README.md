# plecky-rhythm-platformer.com

The website for **Plecky**, the rhythm platformer. Astro, static, deployed to GitHub Pages.

```bash
npm install
npm run dev       # localhost:4321
npm run build     # -> dist/
```

## Pages

Every page is dressed up as one of the game's worlds (colours from `game/assets/worlds/catalog.json`):

| Page | World |
|---|---|
| `/` | Tutorial: trailer, €5, platforms |
| `/game/` | Rock: worlds, Coco, bosses, avatars |
| `/testing/` | JAM: public test sign-up |
| `/bands/` | Death Metal: call for bands |
| `/bugs/` | Thrash: bug report |
| `/privacy/` | Blues |
| `404` | Metal |

Settings (price, Formspree endpoint, GA ID, platforms) are in `src/config.ts`.

## One-time setup

### GitHub Pages
1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. Custom domain: `plecky-rhythm-platformer.com` (also in `public/CNAME`), tick **Enforce HTTPS** once the cert is there.

### DNS (at the registrar)
```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
AAAA  @    2606:50c0:8000::153
AAAA  @    2606:50c0:8001::153
AAAA  @    2606:50c0:8002::153
AAAA  @    2606:50c0:8003::153
CNAME www  acidjunk.github.io.
```

### Formspree
All three forms post to `https://formspree.io/f/mpqjjpnb`. Each submission has a `type` field (`testing`, `band`, `bug`) and its own subject line, so you can filter or route on it in Formspree.

### Google Analytics 4
1. analytics.google.com → Admin → **Create property** ("Plecky site"), timezone Amsterdam, currency EUR.
2. Add a **Web** data stream for `https://plecky-rhythm-platformer.com`.
3. Copy the **Measurement ID** (`G-...`) into `GA_MEASUREMENT_ID` in `src/config.ts` and push.
4. Admin → Events: mark `sign_up` as a **key event**.

Until the ID is set, no Google code is loaded at all. With it, GA runs in Consent Mode v2: cookies only after "Allow stats" in the banner, cookieless pings otherwise.

Custom events: `sign_up` (with `method`: testing / band / bug), `video_play`, `click_platform`, `cta_click`.

### Google Search Console
search.google.com/search-console → add the **domain** property → verify with the DNS TXT record → submit `https://plecky-rhythm-platformer.com/sitemap-index.xml`.

## Assets
- Fonts: Barlow Condensed (OFL), same as the game.
- Art, emblems and screenshots come from the game repo; trailer is `build/promo/2026-11-30-mix`, re-encoded to 720p.
