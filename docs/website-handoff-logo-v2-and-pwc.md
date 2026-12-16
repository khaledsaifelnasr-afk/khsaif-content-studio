# Website handoff: new logo (v2) and the PwC's Academy wording

Prepared 16 Dec 2026 in the Content Studio session. Both changes are approved by Khaled. They are applied from the `khsaif Website` folder, under that folder's own rules (PROJECT.md, brand guideline, QA and deploy steps). Nothing here has been applied yet.

Source files: this repository, folder `Brand/logo-final-v2-2026-12-16/` (branch `main`).
Wording: `docs/website-change-pwc-vcd.md`.

---

## Step 0. Before launch: five-second test (recommended)
Show `sen-primary-light.png` for five seconds to 5 SME owners and ask "what does this company do?". Go ahead if at least 4 say accounting, audit, tax or finance. Stop and come back to the design if 2 or more say crypto or trading.

## Step 1. Copy the files into the website
| From `Brand/logo-final-v2-2026-12-16/` | To the website (suggested name) | Used for |
|---|---|---|
| `sen-primary-dark.svg` | `assets/img/logo-primary-dark.svg` | Header (Midnight background) |
| `sen-primary-light.svg` | `assets/img/logo-primary-light.svg` | White sections, print, PDF |
| `sen-icon-tile.svg` | `assets/img/favicon.svg` (replaces the current one) | Browser tab |
| `favicon.ico` | `favicon.ico` (site root) | Older browsers |
| `apple-touch-icon.png` | `apple-touch-icon.png` (site root) | iPhone home screen |
| `icon-192.png`, `icon-512.png` | `assets/img/icon-192.png`, `assets/img/icon-512.png` | Web manifest |
| `icon-512.png` | `assets/img/sen-icon-512.png` (replaces the current one) | JSON-LD `image` of the ProfessionalService |

Keep the old files until the new version is live and checked.

## Step 2. Header (EN, AR and RU pages)
- Replace the current header logo with `logo-primary-dark.svg`, height 56 to 64 px on desktop, 44 to 48 px on mobile.
- Alt text: EN "Saif El Nasr, Auditing & Tax", AR "Saif El Nasr، تدقيق وضرائب", RU "Saif El Nasr, аудит и налоги".
- Arabic pages: logo on the right (RTL). The logo artwork itself stays in English; no Arabic name in the logo (Khaled's decision).
- The logo stays a link to the home page of the same language.
- Keep the WhatsApp button the only bright element in the header.

## Step 3. Head tags (every page)
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0D1B2A">
```
Web manifest icons: `icon-192.png` and `icon-512.png`, background and theme colour `#0D1B2A`.

## Step 4. PwC's Academy on the VAT diploma
Apply the approved table in `docs/website-change-pwc-vcd.md`:
1. About page, "Credentials you can verify", in EN, AR and RU.
2. Homepage credential strip: replace the duplicate "12+ years" card with "PwC's Academy · UAE VAT Compliance Diploma" in EN, AR and RU.
3. JSON-LD `hasCredential`: name the diploma with PwC's Academy.
Copy the issuer's name exactly as printed on the certificate. Do not write "PwC certified" or anything that suggests PwC endorses the services.

## Step 5. Cache and images
- Bump the asset version (the site uses `?v=53`) so browsers load the new logo.
- If the Open Graph images (`og-image.jpg`, `og-image-ar.jpg`, `og-image-ru.jpg`) show the old logo, rebuild them with the new one.

## Step 6. Check before and after deploy
- Header on desktop, tablet and phone in EN, AR and RU; logo sharp, not stretched, AUDITING & TAX readable.
- Favicon in Chrome, Safari and on an iPhone home screen.
- About page and homepage show PwC's Academy in all three languages.
- JSON-LD valid (Google Rich Results Test).
- Run the website folder's own QA skill before deploy.

## Outside the website (later, with Khaled's yes)
- Instagram and WhatsApp avatar: `sen-icon-square.svg` / `apple-touch-icon.png` exported at 1080 px.
- Reel end card and the reel template in the Content Studio.
- Business card and email signature: `sen-primary-light.png`.

---

## Prompt to paste in the website session

```
Apply two approved changes to khsaif.com, following this folder's own rules, QA and deploy steps:

1. New logo v2. The files are in the GitHub repository khaledsaifelnasr-afk/khsaif-content-studio, branch main, folder Brand/logo-final-v2-2026-12-16/. Follow docs/website-handoff-logo-v2-and-pwc.md in that repository, steps 1, 2, 3, 5 and 6: header logo sen-primary-dark.svg in EN, AR and RU (logo on the right on Arabic pages, no Arabic name in the logo), new favicon, apple-touch-icon and manifest icons, JSON-LD image, cache version bump.

2. PwC's Academy on the VAT Compliance Diploma. Apply the table in docs/website-change-pwc-vcd.md in the same repository: About page credentials, homepage credential strip (replace the duplicate "12+ years" card) and JSON-LD, in EN, AR and RU.

Show me the changes and the QA result before deploying.
```
