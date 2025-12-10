# Website Images Directory

This folder contains all images used throughout the Ladykaka Photos website.

## Folder Structure

### `/hero/`
**Purpose**: Images for the hero section (the fan of cards at the top of homepage)
- Place 7 images here (hero-1.jpg through hero-7.jpg)
- Recommended: High-quality portfolio showcase images
- Format: JPG, 2000px width recommended
- Usage: These appear in the animated fan layout on the homepage

**Example filenames:**
- `hero-1.jpg`
- `hero-2.jpg`
- `hero-3.jpg`
- etc.

**How to use:**
```tsx
src: "/hero/hero-1.jpg"
```

---

### `/portfolio/`
**Purpose**: Portfolio/work gallery images
- Subfolders for organization:
  - `portrait/` - Portrait photography
  - `events/` - Weddings, events
  - `documentary/` - Documentary/street photography
  - `fashion/` - Fashion/editorial photography
  - `nature/` - Landscape/nature photography

**Example filenames:**
- `portfolio/portrait/portrait-1.jpg`
- `portfolio/events/wedding-1.jpg`
- `portfolio/documentary/street-1.jpg`

**How to use:**
```tsx
src: "/portfolio/portrait/portrait-1.jpg"
```

---

### `/case-studies/`
**Purpose**: Large featured images for the Case Studies section
- These are the full-width images with text overlays
- Recommended: High-impact, dramatic images
- Format: JPG, 2000px+ width

**Example filenames:**
- `case-studies/portrait-series.jpg`
- `case-studies/wedding-photography.jpg`
- `case-studies/street-photography.jpg`
- `case-studies/fashion-editorial.jpg`

**How to use:**
```tsx
src: "/case-studies/portrait-series.jpg"
```

---

### `/team/`
**Purpose**: Photos for the "Meet Ladykaka" section
- These are the draggable photo cards
- Recommended: Personal/professional photos
- Format: JPG, square format (800x800px recommended)

**Example filenames:**
- `team/photo-1.jpg`
- `team/photo-2.jpg`
- `team/photo-3.jpg`
- etc.

**How to use:**
```tsx
src: "/team/photo-1.jpg"
```

---

### `/about/`
**Purpose**: Images for the About page
- Profile photos, behind-the-scenes, etc.

**Example filenames:**
- `about/profile.jpg`
- `about/behind-scenes-1.jpg`

**How to use:**
```tsx
src: "/about/profile.jpg"
```

---

### `/clients/`
**Purpose**: Client logo images
- Format: PNG with transparent background (recommended)
- Or JPG with white background

**Example filenames:**
- `clients/client-1.png`
- `clients/client-2.png`

**How to use:**
```tsx
src: "/clients/client-1.png"
```

---

### `/testimonials/`
**Purpose**: Client photos for testimonials
- Small profile photos (200x200px recommended)

**Example filenames:**
- `testimonials/sarah-michael.jpg`

**How to use:**
```tsx
src: "/testimonials/sarah-michael.jpg"
```

---

## Image Optimization Tips

1. **File Formats:**
   - Use JPG for photos (smaller file size)
   - Use PNG for logos (transparency support)
   - Use WebP for better compression (Next.js will convert automatically)

2. **Dimensions:**
   - Hero images: 2000px width
   - Portfolio images: 2000px width
   - Case Studies: 2000px+ width
   - Team photos: 800x800px (square)
   - Client logos: 200-400px width
   - Testimonials: 200x200px

3. **File Size:**
   - Keep images under 2MB each for web
   - Next.js Image component will optimize automatically

4. **Naming Convention:**
   - Use lowercase
   - Use hyphens instead of spaces: `wedding-photo-1.jpg`
   - Be descriptive: `portrait-urban-1.jpg` vs `img1.jpg`

## Quick Reference

All images are referenced from the root `/public` folder:

```tsx
// Hero section
"/hero/hero-1.jpg"

// Portfolio
"/portfolio/portrait/portrait-1.jpg"

// Case Studies
"/case-studies/portrait-series.jpg"

// Team
"/team/photo-1.jpg"

// About
"/about/profile.jpg"

// Clients
"/clients/client-1.png"

// Testimonials
"/testimonials/sarah-michael.jpg"
```

The leading `/` is important - it tells Next.js to look in the `public` folder.

