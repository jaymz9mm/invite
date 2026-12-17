# James & Danielle's Wedding RSVP

A simple, responsive wedding invitation RSVP page built with vanilla HTML, CSS, and JavaScript. Guests can submit their names, emails, and party size through a form that integrates with Google Apps Script for data collection.

## Local Setup

To view the page locally, you'll need to run a simple HTTP server:

### Using Python 3
```bash
python3 -m http.server 8000
```

### Using Python 2
```bash
python -m SimpleHTTPServer 8000
```

### Using Node.js (with `http-server`)
```bash
npx http-server -p 8000
```

Then open your browser to `http://localhost:8000` and navigate to `index.html`.

## Testing

Since this is a static HTML project with no build process or automated tests, testing is manual:

### Manual Testing Checklist

1. **Form Validation**
   - Verify that all three fields (Name, Email, Total Guests) are required
   - Try submitting with empty fields—the browser should prevent submission
   - Verify email field rejects invalid email formats

2. **Form Submission**
   - Fill in all fields with valid data
   - Click "Send RSVP"
   - Confirm the success alert appears: "Thank you for your RSVP! We'll email you soon to confirm."
   - Verify the button text changes to "RSVP Sent!"

3. **Responsive Design**
   - **Mobile (< 768px)**: Open DevTools and set viewport to mobile size
     - Hero image should be relative positioned
     - Title should be dark (#333) and centered
     - Form should stack vertically
     - Submit button should be full width
   - **Desktop (≥ 768px)**:
     - Hero image should be absolute positioned as background
     - Title should be white and positioned over the image
     - Form should have a border and padding
     - Submit button should be max 30% width

4. **Links & Styling**
   - Click the "Parlor Arcade" link—it should open in a new tab
   - Hover over the link—the underline should animate with a gradient
   - Verify button hover state shows the animated gradient background

5. **Cross-Browser**
   - Test in Chrome, Firefox, Safari, and mobile browsers
   - Verify form submission works across all browsers

## Project Structure

- `index.html` — Single-file application with all HTML, CSS, and JavaScript
- `images/` — Hero image for the invitation
- `favicon.png` — Favicon for the page

## Notes

- The form submits to a Google Apps Script endpoint (public by design)
- No external dependencies or build tools required
- All styling is responsive and mobile-first
- Form validation uses native HTML5 validation
