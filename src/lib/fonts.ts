// Fonts are self-hosted via Fontsource and imported in src/app/layout.tsx:
//   @fontsource-variable/fraunces        → "Fraunces Variable"   (display)
//   @fontsource-variable/hanken-grotesk  → "Hanken Grotesk Variable" (body — stand-in)
//   @fontsource-variable/geist-mono      → "Geist Mono Variable" (mono)
//
// Family names are wired into CSS custom properties in globals.css
// (--font-display / --font-body / --font-mono).
//
// TODO: replace the Hanken Grotesk body stand-in with General Sans (Fontshare)
// once its woff2 files are added — add the @font-face (or next/font/local) and
// point --font-body at it.
export {};
