# Font Files

PP Neue Montreal Book font files are already configured:

- `ppneuemontreal-book.otf` (currently in use)
- `ppneuemontreal-bold.otf` (available for bold text)

**Supported formats:** OTF, WOFF, WOFF2, TTF

## Alternative: Using CDN

If you prefer to use a CDN instead of local files, you can:

1. Update `src/app/layout.tsx` to remove the `localFont` import
2. Add a `<link>` tag in the `<head>` section pointing to your font CDN
3. Update `src/app/globals.css` to reference the font family name directly

Example CDN approach:
```tsx
// In layout.tsx, add to <head>:
<link href="YOUR_CDN_URL_HERE" rel="stylesheet" />
```

Then update `globals.css`:
```css
body {
  font-family: 'PP Neue Montreal Book', sans-serif;
}
```
