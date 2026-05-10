# Slotique app icons

Generated from `assets/brand/logo.png` on the Ink (`#0A0A0A`) tile.

## Web — drop into your `<head>`

```html
<!-- Favicons -->
<link rel="icon" type="image/png" sizes="16x16"  href="/assets/icons/favicon-16.png">
<link rel="icon" type="image/png" sizes="32x32"  href="/assets/icons/favicon-32.png">
<link rel="icon" type="image/png" sizes="48x48"  href="/assets/icons/favicon-48.png">

<!-- iOS Home Screen (Safari) -->
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">

<!-- PWA / Android -->
<link rel="manifest" href="/assets/icons/site.webmanifest">
<meta name="theme-color" content="#0A0A0A">
```

## iOS app (Xcode / TestFlight)

1. In Xcode, open `Assets.xcassets` → **AppIcon**.
2. Drag the `.png` files in this folder onto the matching slots, or
3. Replace the `AppIcon.appiconset` folder's contents with the files here — `Contents.json` is already set up for the standard iPhone + iPad slots and the 1024² App Store / TestFlight marketing icon.

The 1024² and all `ios-*` variants are flattened (no alpha, square) per Apple's requirements — iOS applies the rounded mask itself.

## Files

| File | Purpose |
|---|---|
| `favicon-16.png` … `favicon-64.png` | Browser tab |
| `apple-touch-icon.png` (180²) | iOS Safari "Add to Home Screen" |
| `icon-192.png`, `icon-512.png` | PWA / Android (rounded) |
| `icon-192-maskable.png`, `icon-512-maskable.png` | PWA maskable (Android applies mask) |
| `ios-app-store-1024.png` | App Store / TestFlight marketing icon |
| `ios-iphone-60pt-2x/3x.png` (120, 180) | iPhone Home Screen |
| `ios-ipad-76pt-2x.png` (152) | iPad Home Screen |
| `ios-ipad-83-5pt-2x.png` (167) | iPad Pro Home Screen |
| `ios-spotlight-40pt-2x/3x.png` (80, 120) | Spotlight |
| `ios-settings-29pt-2x/3x.png` (58, 87) | Settings |
| `ios-notif-20pt-2x/3x.png` (40, 60) | Notifications |
| `site.webmanifest` | PWA manifest |
| `Contents.json` | Xcode AppIcon set descriptor |
