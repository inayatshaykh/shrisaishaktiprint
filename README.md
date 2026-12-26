# Shri Sai Shakti Print — Website

## File Structure

```
shrisaishaktiprint/
├── index.html              ← Home page
├── products.html           ← All products listing
├── services.html           ← Services page
├── about.html              ← About Us
├── clients.html            ← Our Clients
├── contact.html            ← Contact page
├── enquiry.html            ← Enquiry form ← MAIN CONVERSION PAGE
├── privacy.html            ← Privacy Policy
├── terms.html              ← Terms & Conditions
├── sitemap.xml             ← SEO sitemap
├── robots.txt              ← SEO robots file
├── css/
│   └── style.css           ← All styles
├── js/
│   └── main.js             ← Slider, mobile nav, form submit, tracking
├── images/
│   └── logo.png            ← PUT YOUR LOGO HERE
└── products/               ← 12 product detail pages
    ├── hang-tags.html
    ├── wash-care-labels.html
    ├── woven-labels.html
    ├── heat-transfer-stickers.html
    ├── printed-boxes.html
    ├── pouches.html
    ├── belly-bands.html
    ├── printed-tissue.html
    ├── stickers.html
    ├── price-tickets.html
    ├── marketing-print.html
    └── packaging-labels.html
```

---

## Before Going Live — Checklist

### 1. Add Your Logo
Place your logo file as: `images/logo.png`

### 2. Add Product Photos
Every product page and card has a placeholder `📷 [Add photo]`.
- Replace `<div class="img-placeholder">` sections with `<img src="../images/[filename].jpg" alt="..." />`
- For home/products pages: replace in `<div class="img-wrap">` sections

### 3. Set Up the Enquiry Form (Formspree)
1. Go to https://formspree.io and create a free account
2. Create a new form → copy the Form ID (looks like `xrgvwkdo`)
3. In `enquiry.html`, replace `YOUR_FORM_ID` with your actual ID:
   `action="https://formspree.io/f/YOUR_FORM_ID"`
4. Each submission will email you at the address you registered with Formspree
5. Formspree also supports auto-reply — enable it in your Formspree dashboard

### 4. Connect Google Sheet (via Zapier or Formspree)
Option A — Formspree Pro: has built-in Google Sheets integration  
Option B — Free: use Zapier (free tier) → trigger: Formspree New Submission → action: Add Row to Google Sheet

### 5. Add Google Analytics
1. Go to analytics.google.com → create a property for shrisaishaktiprint.in
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Find and replace `GA_MEASUREMENT_ID` in ALL HTML files:
   - index.html, about.html, services.html, clients.html, contact.html, enquiry.html, products.html, all 12 product pages

### 6. Add Meta Pixel
1. Go to business.facebook.com → Events Manager → Create Pixel
2. Get your Pixel ID
3. Find and replace `PIXEL_ID` in `index.html`

### 7. Register Google Search Console
1. Go to search.google.com/search-console
2. Add property for shrisaishaktiprint.in
3. Verify ownership (HTML file method or DNS)
4. Submit sitemap: https://www.shrisaishaktiprint.in/sitemap.xml

### 8. Update Domain References
If your domain is different from shrisaishaktiprint.in:
- Update all `<link rel="canonical">` tags
- Update all `<meta property="og:url">` tags
- Update the sitemap.xml URLs
- Update robots.txt Sitemap line

---

## Deployment (Netlify — Free)

1. Go to netlify.com and sign up free
2. Drag the entire `shrisaishaktiprint` folder into the Netlify deploy box
3. Your site goes live instantly with a free .netlify.app URL
4. Add your custom domain in Site Settings → Domain Management
5. SSL is automatic (free Let's Encrypt)

---

## Editing Products / Content

You can edit any page directly in a text editor (Notepad, VS Code):
- Product descriptions: edit the `<p>` tags in each product page
- Options table: edit the `<tr>` rows in `options-table`
- Client names: edit `clients.html`
- Contact details: search and replace across all files if numbers change

---

## WhatsApp Number
Currently set to: **+91 9911029669**
To change: search `919911029669` across all files and replace.

## Primary Email
Currently set to: **bisht.ssprint@gmail.com**
To change: search `bisht.ssprint@gmail.com` across all files and replace.
