# King of महाराष्ट्र

A minimal, responsive, dark saffron-themed cricket-content website providing **Free Cricket Updates & Match Insights** with strict consent-first Meta Pixel integration.

## Project Overview

**King of महाराष्ट्र** is a static editorial cricket landing page featuring:
- Centered bilingual branding (`King of` in English, `महाराष्ट्र` in Devanagari Marathi).
- Three reusable content sections: **Latest Cricket News**, **Match Updates** (clearly labeled sample placeholder data), and **Cricket Insights**.
- Strictly free, informational cricket coverage with zero betting, gambling, real-money gaming, or paid tips.
- Consent-first Meta Pixel integration (`2184657978832880`) that only loads after explicit visitor acceptance.
- Accessible cookie-consent banner and footer **Privacy Settings** modal for withdrawing or updating consent at any time.

## Files

- `index.html` — Semantic HTML5 structure, cricket content sections, footer, cookie-consent banner, and privacy modal.
- `styles.css` — Mobile-first CSS3 theme, saffron radial glow, responsive card grids, and reduced-motion support.
- `script.js` — Consent management (`localStorage`), `initializeMetaPixel()`, consent withdrawal handling, and Telegram URL configuration.
- `netlify.toml` — Netlify static publishing configuration (`publish = "."`, empty build command, security headers).
- `.gitignore` — Ignores OS/editor artifacts and local Netlify cache files.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- No frameworks, paid libraries, backend, or database.

## Configuration & Customization

### 1. Website Branding
- Edit the hero title and subtitle in `index.html` inside `<h1 class="brand-title">` and `<p class="brand-subtitle">`.
- Update the `<title>` and `<meta name="description">` tags in `index.html`.

### 2. Color Palette
All theme colors are defined as CSS custom properties at the top of `styles.css`:
- `--saffron`: `#FF7A18`
- `--deep-saffron`: `#E85D04`
- `--bg`: `#100D0A`
- `--surface`: `#19130F`
- `--text-primary`: `#FFFFFF`
- `--text-secondary`: `#B8AFA7`

### 3. Telegram URL
The bottom-center footer anchor in `index.html` uses the placeholder `YOUR_TELEGRAM_LINK`:
```html
<a id="telegram-link" href="YOUR_TELEGRAM_LINK" target="_blank" rel="noopener noreferrer">GrowBoostAI</a>
```
To set your actual Telegram URL, update either the `href` in `index.html` or `TELEGRAM_URL` at the top of `script.js`.

### 4. Meta Pixel ID
The Pixel ID is configured at the top of `script.js`:
```js
const META_PIXEL_ID = "2184657978832880";
```
`initializeMetaPixel()` checks `localStorage` (`kom_marketing_consent === "accepted"`), prevents duplicate initialization, dynamically loads `https://connect.facebook.net/en_US/fbevents.js`, initializes the Pixel, and sends `PageView` only after explicit consent.

### 5. Cookie Consent & Privacy Policy
- Decisions are stored in `localStorage` under `kom_marketing_consent` (`"accepted"` or `"rejected"`).
- No consent is assumed on first visit; the banner is displayed until the visitor chooses.
- Rejecting or withdrawing consent prevents `fbevents.js` from loading (or disables `window.fbq` for future events if previously accepted in the same session).
- Replace the placeholder Privacy Policy copy inside `#privacy-modal` in `index.html` with your verified legal Privacy Policy before production launch.

## Deployment

### GitHub
Repository: `https://github.com/omj2002/Growboostai.git`

```bash
git add .
git commit -m "Build King of महाराष्ट्र website with consent-first Meta Pixel"
git push -u origin main
```

### Netlify
1. Log in to Netlify and choose **Add new site -> Import an existing project**.
2. Connect GitHub and select `omj2002/Growboostai`.
3. Keep the build command empty and set the publish directory to `.` (configured automatically by `netlify.toml`).
4. Deploy on the free plan.
