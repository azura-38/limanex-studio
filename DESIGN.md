# Limanex Studio — Design System (`DESIGN.md`)

## Visual Direction — Daylight Architectural Studio

- **Design System:** `@astryxdesign/core` (`0.7.17`) + custom local theme `limanex` (`themes/limanex/limanex.theme.ts`, wired via `src/astryx-themes.ts`).
- **Color Modes:** Daylight-first default (`light`) with synchronized full `dark` mode toggle persisted under `localStorage['limanex-theme-mode']`, plus nested `<Theme mode="dark">` contrast band for Block Dimension.
- **Surface & Ink Palette:**
  - Light: Body `#F7F6F2`, Surface/Card `#FFFFFF`, Muted `#EFECE5`, Primary Ink `#14171F`, Secondary Ink `#4B5263`, Accent Cobalt `#1F4FD8` (Text Accent `#1642C4`).
  - Dark: Body `#111317`, Surface `#181B21`, Card `#20242D`, Muted `#242833`, Primary Ink `#F2F4F8`, Secondary Ink `#A1A9BA`, Accent Cobalt `#6D9BFF`.
- **Typography:**
  - Headings / Display: `Bricolage Grotesque` (500, 600, 700)
  - Body / UI: `Figtree` (400, 500, 600)
  - Technical / File / Numeric Data: `JetBrains Mono` (400, 500) with `tabular-nums`
- **Corners & Spacing:** Medium architectural corners (`--radius-element: 0.625rem`, `--radius-container: 0.75rem`) with generous section spacing (`clamp(56px, 7vw, 96px)`).

## Craft & Motion Discipline

- No eyebrow kickers or decorative section numbers above headings.
- No captions beneath photographs or video frames.
- No carousel sliders or unnecessary preview modals — interactive live UI artifacts (`VitaCaseArtifact`, `BlockDimensionStage`, `MeowoirsVideo`) sit directly on the canvas.
- Motion uses `--ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1)`, hover states gated by `@media (hover: hover)`, tactile `:active { transform: scale(0.97) }`, and full `prefers-reduced-motion: reduce` support.
- CSS cascade layers declared explicitly in `src/styles/globals.css`: `@layer reset, astryx-base, astryx-theme, studio;`.
