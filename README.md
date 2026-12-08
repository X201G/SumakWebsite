# Sumak Traders LLP — Website starter

A responsive, static, multi-page company profile website built with plain HTML, CSS and JavaScript. No build tools or framework are required.

## Pages
- `index.html` — Home
- `about.html` — About the company
- `business.html` — Business overview and reserved company-profile document area
- `capabilities.html` — Capabilities and strengths
- `contact.html` — Contact details
- `emailredirect.html` — Blank page that opens an email to the configured contact address

## Preview locally
Open `index.html` in a browser. For a more reliable local preview, run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replace the temporary logo
Replace `assets/images/dummy-logo.svg` with your logo, keeping the same filename. Alternatively, update the image paths in the HTML files. The logo appears in the header, homepage hero and footer.

If using a PNG logo, update each `src="assets/images/dummy-logo.svg"` reference to your PNG filename.

## Replace placeholder content
Search the HTML files for square-bracketed instructions such as `[Insert ...]`, and replace them with company-approved content. Also update:
- `INFO_EMAIL`
- `+91 XXXXX XXXXX`
- `[Insert public business address]`
- The footer email link and visible email text

The company profile document placeholder is in `business.html`. When your PDF is ready, add it to `assets/documents/` and replace the placeholder card with a link to the PDF.

## Hosting on Cloudflare Pages with GitHub
1. Create a GitHub repository and upload the contents of this folder (not the outer zip).
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
3. Select the repository.
4. For a plain HTML site, leave the build command empty and set the build output directory to `/` (or the repository root, as the dashboard requests).
5. Deploy.
6. Add your custom domain in the Pages project's **Custom domains** section and follow the DNS instructions shown by Cloudflare.

No Node.js, package manager, framework or build command is needed.

## Notes
- No factory, office or staff photographs are used.
- The blue graphic panels are created with CSS, not external photos.
- Google Fonts are loaded online; system fallbacks are included.
- The contact page is informational only; no contact form is included, so there is no backend to maintain.
- Review all placeholder text and public contact details before publishing.
