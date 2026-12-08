# Swamimai Vaastu colour system

Warm ivory gives the main reading surfaces room to breathe. The terracotta family provides contrast between sections and carries primary consultation actions. Antique gold marks selected states, focus, and small details.

| Family | Palette | Semantic roles |
| --- | --- | --- |
| Ivory | `#FAF7F0`, `#FFFCF7`, `#F3EDE3`, `#FFFFFF` | Page background, navigation, fields and panels, alternating reading sections, and text on deep terracotta |
| Terracotta | `#B6785C`, `#EBD8CC`, `#D4A58F`, `#8D503B` | Service and product features, consultation cards, footer, selected treatments and primary CTAs |
| Antique gold | `#C5A059`, `#DFC58B`, `#98732F` | Icons, keylines, progress, active navigation, focus and selected detail panels |
| Neutrals | `#302A24`, `#665C52`, `#E4DCD0` | Primary text, supporting text and fine decorative borders |

Use the semantic tokens in `public/colours.css` when adding pages or components. Use `--surface-page`, `--surface-raised`, or `--surface-sand` for reading surfaces. Use `--surface-tinted` or `--surface-tinted-soft` for larger terracotta areas. Put `--text-on-dark` on `--surface-strong` and use `--accent-ink` for readable gold-toned labels on light surfaces. Input boundaries use `--border-control`. Status and WhatsApp colours have dedicated tokens.

Primary consultation CTAs use deep terracotta with white text and deepen on hover or press. Secondary actions use a visible outline. Tertiary actions use an underlined text treatment. Fine-pointer hover states use the existing short transitions. Keyboard focus has a visible outline, and selected navigation and calendar states have an additional underline or outline. The form retains its sending label, disabled state and validation messages. Existing animations respect the reduced-motion preference.

## Visual review

[Desktop before and after](evidence/colour-system-desktop.webp) · [Mobile before and after](evidence/colour-system-mobile.webp)

The comparisons use the same viewport and page position before and after. The baseline is staging commit `0b35c83`.

| Viewport | Warm ivory | Muted terracotta | Antique gold |
| --- | ---: | ---: | ---: |
| Desktop | 66.1% | 31.4% | 2.5% |
| Mobile | 62.9% | 33.2% | 3.9% |

The estimates use full-page screenshots of the homepage, About, Services, Vaastu, Vedic Numerology, Products, Appointment, Contact and Journal at 1440 × 900 and 390 × 844 CSS pixels. Photograph and canvas rectangles were excluded. Percentages describe pixels matching the family colours and their shared flat surface tints. Text, functional colours and blended edges outside those swatches were excluded. Page lengths weight the totals by surface area. Gold occupies less area than the nominal 10% because most of its applications are thin lines, icons and focus indicators.

## Verification

- Built 40 prerendered routes and audited all 41 rendered documents, including the standalone holding page, in Chromium. Axe reported zero violations. Checked the same pages for horizontal overflow at 320px, 390px and 768px.
- Type checking, lint, formatting, seven unit tests and 17 Playwright tests passed. The browser suite covers keyboard and touch navigation, the appointment calendar, preview submissions and receipts, form validation, sending state, gallery interaction, reduced motion and SEO metadata.
- Sampled the photo behind the homepage hero copy at eight widths from 320px to 1920px. The lowest contrast ratios were 4.51:1 for the numerology link and 5.15:1 for WhatsApp.
- Representative solid-colour contrast ratios use the WCAG relative luminance formula. Focus and control boundaries are evaluated against adjacent surfaces.

| Combination | Contrast |
| --- | ---: |
| Primary ink on ivory | 13.25:1 |
| Supporting ink on the terracotta tint | 4.88:1 |
| White CTA label on deep terracotta | 6.13:1 |
| Gold focus outline against the terracotta tint | 3.13:1 |
| Control boundary against light ivory | 5.00:1 |
| WhatsApp label on the terracotta tint | 5.76:1 |
| Error text on the error surface | 7.09:1 |
| Success text on the success surface | 6.97:1 |
| Advisory text on the advisory surface | 5.88:1 |

## Changed files

| File | Purpose |
| --- | --- |
| `public/colours.css` | Sitewide brand, semantic, interaction and functional colour tokens |
| `src/styles.css` | Shared page surfaces, navigation, forms, calendar, cards, footer, CTA treatments and interaction states |
| `public/coming-soon.css` and `src/holding.tsx` | The same palette and browser theme colour for the standalone holding page |
| `scripts/prerender.tsx` | The palette's warm ivory sets the prerendered browser and manifest theme colour |
| `worker/holding.ts` and `tests/holding.test.ts` | Serve the holding page's shared stylesheet and verify it stays available in holding mode |
| `docs/COLOUR-SYSTEM.md` and `docs/evidence/colour-system-*.webp` | Token guidance, colour measurements, QA and visual comparisons |
