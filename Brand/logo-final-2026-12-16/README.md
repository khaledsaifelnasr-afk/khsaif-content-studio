# SEN website logo system (proposed 16 Dec 2026)

Chosen direction: **H as the primary mark, with the S of M as its small-size version**. One idea at every size: the clock ring of the existing SEN mark (on time), whose 12 and 6 ticks become the S's currency bars (₿-style). Built after the lessons in `docs/LEARNING-LOG.md` section 5; round 1 and 2 are in the sibling folders.

## Files
| File | Use |
|---|---|
| `sen-lockup-dark.svg/.png` | Website header and anything on Midnight |
| `sen-lockup-light.svg/.png` | White backgrounds: documents, cards, proposals |
| `sen-lockup-mono.svg/.png`, `sen-lockup-monoRev.svg/.png` | One-colour uses: stamps, engraving, fax, black-and-white print |
| `sen-mark-{dark,light,mono,monoRev}.svg/.png` | The mark alone, transparent background, 512 px PNG |
| `sen-icon-tile.svg`, `icon-16/32/48/192/512.png` | Small sizes: browser tab, Android/PWA icons (rounded Midnight tile, S with bars) |
| `sen-icon-square.svg`, `apple-touch-icon.png` (180 px) | Square version for iPhone home screen and the Instagram avatar (Instagram crops it to a circle) |
| `favicon.ico` | 16, 32 and 48 px in one file |
| `src/gen3.js`, `src/svg2png.js` | How the files were drawn (Space Grotesk Bold outlines + corrections) and rendered |

## Rules
- Below about 40 px use the tile (S with bars), never the ring lockup: the ring and name stop reading at that size.
- Colours: Midnight #0D1B2A, White, Sand Gold #D9A441 for the bars only, Cyan #00C2FF for the ring only. Steel #3E5A75 for "AUDITING & TAX" on white.
- Clear space around the mark: at least the height of one currency bar on every side.
- Do not use the UAE dirham symbol in the brand (CBUAE guideline).

## For the website (done from the `khsaif Website` folder, under its own rules)
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/sen-icon-tile.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```
Header logo: `sen-lockup-dark.svg`. Web manifest icons: `icon-192.png`, `icon-512.png`.

Status: proposed; not on the website, Instagram or reels until Khaled approves the final version.
