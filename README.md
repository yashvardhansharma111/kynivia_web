# KYNIVA — landing page

Marketing site for the KYNIVA AI strength-coaching app. React + Vite + Tailwind,
with a three.js hero.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Layout

```
src/
  components/
    layout/      Header, Footer
    sections/    Hero, Features, HowItWorks, ExerciseLibrary, Pricing, CallToAction
    three/       CrystalCanvas — the 3D hero
  context/       AccessibilityContext — reduce-motion toggle
```

## Theme

Colours mirror `src/constants/theme.ts` in the mobile app, so the site and the
product read as one brand. They are defined once in `tailwind.config.js`:

| Token      | Hex       | Use              |
| ---------- | --------- | ---------------- |
| `ink-900`  | `#0B0E16` | page background  |
| `ink-800`  | `#111827` | card surface     |
| `ink-700`  | `#1A2035` | raised surface   |
| `ink-600`  | `#1F2638` | borders          |
| `brand`    | `#00D4FF` | accent           |
| `muted`    | `#8B8FA8` | secondary text   |

Shared classes (`.k-card`, `.k-gradient`, `.k-btn-primary`, `.k-eyebrow`,
`.k-rule`) live in `src/index.css`.

## Motion

Every animated component reads `reduceMotion` from `AccessibilityContext`, which
seeds from `prefers-reduced-motion` and can be toggled from the header. When it
is on, the crystal stops rotating, the exercise marquee becomes a plain
scrollable row, and transitions collapse to ~0s.

## Credits

Built on the structure of [Flex-gym](https://github.com/btwitsPratyush/Flex-gym)
by btwitsPratyush. Exercise imagery from
[free-exercise-db](https://github.com/yuhonas/free-exercise-db) (The Unlicense,
public domain).
