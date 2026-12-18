# KING — महाराष्ट्र

A royal, cinematic cricket promotional landing page built with semantic HTML5, CSS3, and vanilla JavaScript.

## Design Highlights

- **Cinematic Atmospheric Background**: Deep navy-black gradients, subtle purple lighting, warm central spotlight, crimson bottom glow, twinkling stars, and floating golden particles.
- **Symmetrical Corner Banners**: Hanging saffron-gold royal banners with diamond emblems and pointed ribbon tails on both upper corners.
- **Central Royal Emblem**: Diamond-shaped crest featuring a golden crown, Maharashtra-inspired motif, `KING` lettering, and an ornamental blue seal.
- **Royal Typography**: Large metallic-gold `KING` serif display heading paired with a crimson-and-gold `महाराष्ट्र` ribbon.
- **Primary CTA & Footer Badge**: Glowing saffron-gold `JOIN TELEGRAM` pill button and a bottom-center `@growboostai` pill badge, both opening `https://t.me/+b1LWeakJ91xkMDJl` in a new tab.
- **Accessible & Reduced-Motion Aware**: Respects `prefers-reduced-motion` and scales cleanly across desktop and mobile viewports without horizontal scrolling.

## Files

- `index.html` — Semantic HTML5 structure, inline SVG royal crest, corner banners, `JOIN TELEGRAM` CTA, and `GROWBOOSTAI` badge.
- `styles.css` — Cinematic lighting layers, metallic gradients, ribbon styling, responsive layout, and reduced-motion rules.
- `script.js` — Lightweight HTML5 Canvas golden particle animation with visibility and `prefers-reduced-motion` support.
- `netlify.toml` — Netlify static publishing configuration (`publish = "."`, empty build command, security headers).
- `.gitignore` — Ignores OS/editor artifacts and local Netlify cache files.

## Configuration

- **Telegram Username**: `@growboostai`
- **Telegram Invite Link**: `https://t.me/+b1LWeakJ91xkMDJl` (configured on both `.telegram-cta` and `.growboost-badge` in `index.html`)

## Deployment

### GitHub
Repository: `https://github.com/omj2002/Growboostai.git`

### Netlify
1. Log in to Netlify and choose **Add new site -> Import an existing project**.
2. Connect GitHub and select `omj2002/Growboostai`.
3. Leave the build command empty and set the publish directory to `.` (configured automatically by `netlify.toml`).
4. Deploy on the free plan.
