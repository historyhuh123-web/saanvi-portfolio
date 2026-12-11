# Saanvi Sharma — Personal Portfolio

A lightweight, responsive portfolio built with semantic HTML, CSS and vanilla JavaScript. No package install or build step is required.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server. For example, from this directory run `py -m http.server 8000` and open `http://localhost:8000`.

## Update content

Edit `content.js`. Projects, current learning, certificates and experience are intentionally empty until verified details are ready. Add items to those arrays to populate the matching sections. Project fields can include `id`, `title`, `category`, `description`, `status`, `tools`, `date` and `artLabel`. A project `image` field can be added later with a local path and descriptive alt text; the current cards use abstract typographic previews to avoid presenting invented work as real.

Set `identity.email` to enable the email contact. Social handles and links for Instagram and Behance are prefilled from the supplied brief; replace placeholder profile links when available. Set canonical domain values in `robots.txt` and `sitemap.xml` before deployment.

## Deploy and custom domain

Upload the folder contents to any static hosting provider (such as GitHub Pages, Netlify or Cloudflare Pages). Connect a custom domain in that provider's domain settings, then follow its DNS instructions. Replace `your-domain.example` in `robots.txt` and `sitemap.xml`, and update the Open Graph image URL in `index.html` if the deployed path differs.

## Notes

Fonts load from Google Fonts when online and fall back to Georgia and system sans-serif fonts offline. Contact is through the configured email link; there is no message-submission backend.

## Add your original images

Copy design images into ssets/designs/ and certificate scans into ssets/certificates/. Then set each item's image path in content.js (for example, ssets/designs/velaris-v12.jpg) and keep the matching imageAlt text descriptive. Certificate entries also accept an image path. The project gallery supports these image paths and uses the supplied design title as fallback alt text.
