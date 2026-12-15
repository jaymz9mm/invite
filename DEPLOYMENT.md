# Deployment Guide

This is a static HTML wedding RSVP application ready for deployment to any static hosting service.

## Quick Start

### Netlify (Recommended)

1. Connect this repository to [Netlify](https://app.netlify.com)
2. Configure:
   - **Build command:** (leave empty)
   - **Publish directory:** `.` (root)
3. Deploy

### GitHub Pages

1. Go to repository Settings → Pages
2. Select "Deploy from a branch"
3. Choose `main` branch, root directory
4. Save

### Other Platforms

Deploy the following to your static hosting service:
- `index.html` — Main application file
- `favicon.png` — Favicon
- `images/` — Static assets directory

## Architecture

- **Single-file app:** All HTML, CSS, and JavaScript in `index.html`
- **No build process:** Static file, ready to serve as-is
- **Backend:** Google Apps Script (external)
- **Responsive:** Mobile-first design with desktop support

## Files

- `index.html` — Wedding RSVP form application
- `favicon.png` — Site favicon
- `images/thatsusatourwedding.jpeg` — Hero image
- `.gitignore` — Git configuration

## Support

For questions about the app, see the inline comments in `index.html`.
