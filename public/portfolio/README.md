# Portfolio Images

Place your portfolio images in this folder.

## Recommended Structure:

You can organize images by category:
- `public/portfolio/portrait/` - Portrait photography
- `public/portfolio/events/` - Event photography (weddings, etc.)
- `public/portfolio/documentary/` - Documentary photography
- `public/portfolio/fashion/` - Fashion/editorial photography
- `public/portfolio/nature/` - Landscape/nature photography

Or simply place all images directly in `public/portfolio/` and name them descriptively:
- `portrait-1.jpg`
- `wedding-1.jpg`
- `street-1.jpg`
- etc.

## How to Use:

In your components, reference images like this:
- `/portfolio/portrait-1.jpg` (if in root portfolio folder)
- `/portfolio/portrait/portrait-1.jpg` (if in subfolder)

Example:
```tsx
src: "/portfolio/wedding-1.jpg"
```

## Image Optimization Tips:

- Use JPG for photos (smaller file size)
- Recommended dimensions: 2000px width (Next.js will optimize automatically)
- Keep file sizes reasonable (under 2MB per image for web)

