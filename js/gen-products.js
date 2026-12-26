// Product page generator — run with Node.js: node js/gen-products.js
// This generates all 12 product detail pages

const fs = require('fs');
const path = require('path');

const NAV = `
  <div class="top-bar">
    <div class="container">
      <span>📍 E-45, 1st Floor, Sector-8, Noida</span>
      <div class="top-links">
        <a href="tel:+919911029669">📞 +91 99110 29669</a>
        <a href="mailto:bisht.ssprint@gmail.com">✉ bisht.ssprint@gmail.com</a>
      </div>
    </div>
  </div>
  <header>
    <div class="container">
      <div class="nav-wrapper">
        <a href="../index.html" class="logo-area">
          <img src="../images/logo.png" alt="S3 Prints Logo" width="56" height="56" onerror="this.style.display='none'" />
          <div class="logo-text">
            <h1>S3 Prints</h1>
            <span>Premium Printing &amp; Packaging</span>
          </div>
        </a>
        <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav id="main-nav">
          <ul>
            <li><a href="../index.html">Home</a></li>
            <li class="dropdown">
              <a href="../products.html" class="active">Our Products</a>
              <ul class="dropdown-menu">
                <li class="cat-label">Garment Trims</li>
                <li><a href="hang-tags.html">Hang Tags</a></li>
                <li><a href="wash-care-labels.html">Wash Care Labels</a></li>
                <li><a href="woven-labels.html">Woven Labels</a></li>
                <li><a href="heat-transfer-stickers.html">Heat Transfer Stickers</a></li>
                <li class="cat-label">Packaging</li>
                <li><a href="printed-boxes.html">Printed Boxes</a></li>
                <li><a href="pouches.html">Pouches &amp; Button Bags</a></li>
                <li><a href="belly-bands.html">Belly Bands &amp; Wrap Bands</a></li>
                <li><a href="printed-tissue.html">Printed Tissue Papers</a></li>
                <li class="cat-label">Marketing &amp; Stationery</li>
                <li><a href="stickers.html">Stickers</a></li>
                <li><a href="price-tickets.html">Price Tickets &amp; Clothing Tags</a></li>
                <li><a href="marketing-print.html">Leaflets, Brochures &amp; Posters</a></li>
                <li><a href="packaging-labels.html">Packaging Labels &amp; Inserts</a></li>
              </ul>
            </li>
            <li><a href="../services.html">Services</a></li>
            <li><a href="../about.html">About Us</a></li>
            <li><a href="../clients.html">Our Clients</a></li>
            <li><a href="../contact.html">Contact</a></li>
            <li><a href="../enquiry.html" class="btn-primary" style="padding:0.45rem 1.1rem;font-size:0.88rem;">Get a Quote</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>`;

const FOOTER = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>S3 Prints</h4>
          <p>Premium Printing &amp; Packaging. Manufacturer and wholesale supplier serving Delhi NCR.</p>
          <p style="margin-top:0.8rem;"><a href="mailto:bisht.ssprint@gmail.com">bisht.ssprint@gmail.com</a></p>
        </div>
        <div class="footer-col">
          <h4>Products</h4>
          <ul>
            <li><a href="hang-tags.html">Hang Tags</a></li>
            <li><a href="wash-care-labels.html">Wash Care Labels</a></li>
            <li><a href="woven-labels.html">Woven Labels</a></li>
            <li><a href="printed-boxes.html">Printed Boxes</a></li>
            <li><a href="../products.html">View All →</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="../about.html">About Us</a></li>
            <li><a href="../services.html">Services</a></li>
            <li><a href="../clients.html">Our Clients</a></li>
            <li><a href="../contact.html">Contact</a></li>
            <li><a href="../enquiry.html">Enquiry</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:01204139491">📞 0120-4139491</a></li>
            <li><a href="tel:+919911029669">📱 +91 99110 29669</a></li>
            <li style="color:#ccc;font-size:0.88rem;margin-top:0.5rem;">E-45, 1st Floor, Sector-8, Noida</li>
          </ul>
          <div style="margin-top:1rem;">
            <a href="../privacy.html" style="font-size:0.82rem;color:#aaa;display:block;margin-bottom:0.3rem;">Privacy Policy</a>
            <a href="../terms.html" style="font-size:0.82rem;color:#aaa;">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 S3 Prints. All rights reserved.</span>
        <span>Proprietor: Ganesh Bisht | Noida, UP</span>
      </div>
    </div>
  </footer>
  <div class="fab-container">
    <a href="https://wa.me/919911029669?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20products." class="fab fab-whatsapp" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </a>
    <a href="tel:+919911029669" class="fab fab-call" aria-label="Call us">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
    </a>
  </div>`;

function buildPage(p) {
  const optRows = p.options.map(([k,v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('\n');
  const relCards = p.related.map(r => `
    <div class="product-card">
      <div class="img-wrap"><div class="img-placeholder">📷 [Add photo]</div></div>
      <div class="card-body">
        <h3>${r.name}</h3>
        <a href="${r.href}" class="btn-outline" style="font-size:0.85rem;padding:0.4rem 1rem;">View Details</a>
      </div>
    </div>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${p.title}</title>
  <meta name="description" content="${p.meta}" />
  <link rel="canonical" href="https://www.S3 Prints.in/products/${p.file}" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','GA_MEASUREMENT_ID');</script>
  <link rel="stylesheet" href="../css/style.css" />
</head>
<body>
${NAV}

  <div class="page-hero">
    <div class="container">
      <h1>${p.name}</h1>
      <p>${p.hero}</p>
      <div class="breadcrumb"><a href="../index.html">Home</a> › <a href="../products.html">Our Products</a> › ${p.name}</div>
    </div>
  </div>

  <section class="product-detail">
    <div class="container">
      <div class="product-detail-grid">
        <div class="product-img-main">
          <div class="placeholder-box" style="text-align:center;color:#aaa;padding:2rem;">
            <div style="font-size:4rem;margin-bottom:1rem;">📷</div>
            <p>[Add ${p.name} photo here]</p>
            <p style="font-size:0.8rem;margin-top:0.5rem;">Replace with your actual product image</p>
          </div>
        </div>
        <div class="product-info">
          <span class="cat-badge">${p.cat}</span>
          <h1>${p.name}</h1>
          <p>${p.desc}</p>
          <table class="options-table">
            <thead><tr><th>Specification</th><th>Details</th></tr></thead>
            <tbody>${optRows}</tbody>
          </table>
          <div class="enquiry-cta">
            <a href="../enquiry.html?product=${encodeURIComponent(p.name)}" class="btn-primary">Get a Quote</a>
            <a href="https://wa.me/919911029669?text=Hi%2C+I+would+like+to+enquire+about+${encodeURIComponent(p.name)}." class="btn-outline" target="_blank" rel="noopener">💬 WhatsApp Us</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section style="background:#f8f5f0;padding:3rem 0;">
    <div class="container">
      <h2 class="section-title">Also Available</h2>
      <p class="section-subtitle">Other products you may be interested in</p>
      <div class="products-grid" style="grid-template-columns:repeat(3,1fr);max-width:700px;margin:0 auto;">
        ${relCards}
      </div>
    </div>
  </section>

  <section style="background:#e63946;padding:2.5rem 0;text-align:center;">
    <div class="container">
      <h2 style="color:#fff;font-size:1.6rem;margin-bottom:0.6rem;">Need a custom quote for ${p.name}?</h2>
      <p style="color:rgba(255,255,255,0.9);margin-bottom:1.4rem;">Upload your artwork and tell us your quantity. We'll respond within 24 hours.</p>
      <a href="../enquiry.html" class="btn-primary" style="background:#fff;color:#e63946;">Send an Enquiry</a>
      &nbsp;&nbsp;
      <a href="tel:+919911029669" class="btn-outline" style="border-color:#fff;color:#fff;">📞 Call Now</a>
    </div>
  </section>

${FOOTER}
  <script src="../js/main.js"></script>
</body>
</html>`;
}

const products = [
  {
    file: 'hang-tags.html',
    name: 'Hang Tags',
    title: 'Hang Tags Manufacturer Noida | Custom Hang Tags | S3 Prints',
    meta: 'Custom hang tags manufacturer in Noida. Paper, kraft, foil and specialty finish hang tags for garment brands and exporters across Delhi NCR.',
    cat: 'Garment Trims',
    hero: 'Custom-shaped hang tags in paper, kraft, foil and specialty finishes',
    desc: 'Custom-designed hang tags for garment and fashion brands. Available in paper, kraft, art card, metallic foil and specialty finishes. We produce hang tags in any shape — rectangular, die-cut, oval, round with corner cuts — with offset or digital printing, foil stamping, embossing and UV coating options. Suitable for clothing, accessories, footwear and home textiles. Minimum quantity flexible for both small brands and large export orders.',
    options: [['Material','Art Card, Kraft, Recycled, Metallic Foil'],['Printing','Offset, Digital, Screen'],['Finish','Matt Laminate, Gloss, UV Spot, Foil Stamp, Emboss'],['Shape','Standard, Die-cut, Custom'],['String / Pin','Cotton, Nylon, Metal Pin'],['Min. Order','On request']],
    related: [{name:'Wash Care Labels',href:'wash-care-labels.html'},{name:'Woven Labels',href:'woven-labels.html'},{name:'Price Tickets',href:'price-tickets.html'}]
  },
  {
    file: 'wash-care-labels.html',
    name: 'Wash Care Labels',
    title: 'Wash Care Labels Manufacturer Noida | Printed Care Labels | S3 Prints',
    meta: 'Wash care label manufacturer and supplier in Noida. Printed and woven wash care labels meeting international care symbol standards for garments.',
    cat: 'Garment Trims',
    hero: 'Printed and woven care labels meeting ISO 3758 standards',
    desc: 'Printed wash care labels with standard and custom care symbols for garments, home textiles and accessories. We produce satin, cotton and poly-twill labels with up to full-colour printing and heat-transfer options. Labels meet international ISO 3758 care symbol standards. Available in cut-and-fold, straight-cut and printed versions with any combination of care instructions, fibre content and country-of-origin text. Supplied in rolls or cut packs.',
    options: [['Material','Satin, Cotton, Polyester Twill'],['Printing','Screen, Digital, Thermal'],['Symbol Standard','ISO 3758 / ASTM D5489'],['Supply Format','Roll, Cut Pack, Folded'],['Languages','English + any other language'],['Min. Order','On request']],
    related: [{name:'Woven Labels',href:'woven-labels.html'},{name:'Hang Tags',href:'hang-tags.html'},{name:'Packaging Labels',href:'packaging-labels.html'}]
  },
  {
    file: 'woven-labels.html',
    name: 'Woven Labels',
    title: 'Woven Labels Supplier Delhi NCR | Custom Woven Labels | S3 Prints',
    meta: 'Custom woven labels manufacturer in Noida. High-quality damask, satin and taffeta woven labels for garment brands and exporters. Supplier in Delhi NCR.',
    cat: 'Garment Trims',
    hero: 'Premium damask, satin and taffeta woven labels for garment brands',
    desc: 'Woven labels carry your brand identity with durability and a premium feel that printed labels cannot match. We manufacture damask, satin and taffeta woven labels in any size with fine-detail weaving. Used for brand main labels, care labels, size tabs and special edition labels. Supplied heat-fold, straight-cut, mitre-fold or as iron-on. Suitable for high-volume export orders as well as small brand runs.',
    options: [['Weave Type','Damask, Satin, Taffeta'],['Fold Type','Straight Cut, End Fold, Mitre Fold, Centre Fold'],['Attachment','Sew-on, Iron-on'],['Colours','Up to 8 colours'],['Backing','With or without backing'],['Min. Order','On request']],
    related: [{name:'Wash Care Labels',href:'wash-care-labels.html'},{name:'Hang Tags',href:'hang-tags.html'},{name:'Heat Transfer Stickers',href:'heat-transfer-stickers.html'}]
  },
  {
    file: 'heat-transfer-stickers.html',
    name: 'Heat Transfer Stickers',
    title: 'Heat Transfer Stickers Manufacturer Noida | Iron-On Labels | S3 Prints',
    meta: 'Heat transfer sticker and iron-on label manufacturer in Noida. Custom heat transfer labels for t-shirts, sportswear, bags and garments. Delhi NCR supplier.',
    cat: 'Garment Trims',
    hero: 'Iron-on heat transfer labels for t-shirts, sportswear and activewear',
    desc: 'Heat transfer stickers (iron-on labels) replace sewn labels for a smooth, skin-friendly finish on t-shirts, sportswear, bags and activewear. We produce full-colour heat transfer designs in any shape and size. Applied with standard heat press at the specified temperature and time. Washfast and durable. Suitable for brand logos, care instructions, size info and decorative graphics. Available in PVC-free and eco-friendly substrates.',
    options: [['Type','Standard, PVC-Free, Metallic'],['Colour','Full Colour CMYK, Spot Colours'],['Application','Heat Press (160–180°C)'],['Washability','40+ wash cycles'],['Size','Custom'],['Min. Order','On request']],
    related: [{name:'Woven Labels',href:'woven-labels.html'},{name:'Hang Tags',href:'hang-tags.html'},{name:'Stickers',href:'stickers.html'}]
  },
  {
    file: 'printed-boxes.html',
    name: 'Printed Boxes',
    title: 'Printed Boxes Manufacturer Noida | Custom Packaging Boxes | S3 Prints',
    meta: 'Custom printed boxes manufacturer in Noida. Corrugated, rigid and folding carton boxes for retail, gifting and product packaging. Serving Delhi NCR.',
    cat: 'Packaging',
    hero: 'Custom corrugated, rigid and folding carton boxes with full-colour printing',
    desc: 'Custom printed packaging boxes for retail, gifting, e-commerce and product presentation. We manufacture corrugated shipping boxes, rigid gift boxes and folding carton boxes with full-colour offset printing, lamination, foil stamping, embossing and die-cut windows. Boxes are designed to your exact product dimensions. Ideal for fashion, cosmetics, food, electronics and gift sectors. All design and pre-press handled in-house.',
    options: [['Box Type','Corrugated, Rigid, Folding Carton'],['Printing','Full Colour Offset, Digital'],['Finish','Matt/Gloss Laminate, Foil, Emboss, Spot UV'],['Features','Die-cut Windows, Inserts, Ribbon'],['Size','Custom to your product'],['Min. Order','On request']],
    related: [{name:'Pouches & Button Bags',href:'pouches.html'},{name:'Belly Bands',href:'belly-bands.html'},{name:'Printed Tissue Papers',href:'printed-tissue.html'}]
  },
  {
    file: 'pouches.html',
    name: 'Pouches & Button Bags',
    title: 'Printed Pouches & Button Bags Manufacturer Noida | S3 Prints',
    meta: 'Custom printed pouches and button bags manufacturer in Noida. Garment accessory pouches and button bags for retail and fashion brands. Delhi NCR supplier.',
    cat: 'Packaging',
    hero: 'Custom printed pouches and button bags for garment accessories and retail',
    desc: 'Custom printed pouches and button bags for garment accessories, jewellery, cosmetics and retail use. Available in paper, non-woven, fabric and poly materials with single or multi-colour printing. Button bags are supplied with matching or branded button cards. Used by garment brands to pack spare buttons, threads and accessories. Pouches available with zip lock, velcro, drawstring or heat-seal closures.',
    options: [['Material','Paper, Non-woven, Fabric, Poly'],['Closure','Zip, Velcro, Drawstring, Heat Seal'],['Printing','Offset, Screen, Digital'],['Use','Button Bags, Jewellery, Accessories'],['Colour','Custom printed'],['Min. Order','On request']],
    related: [{name:'Printed Boxes',href:'printed-boxes.html'},{name:'Belly Bands',href:'belly-bands.html'},{name:'Printed Tissue Papers',href:'printed-tissue.html'}]
  },
  {
    file: 'belly-bands.html',
    name: 'Belly Bands & Wrap Bands',
    title: 'Belly Bands & Wrap Bands Manufacturer Noida | S3 Prints',
    meta: 'Custom belly bands and wrap bands manufacturer in Noida. Printed garment belly bands and product wrap bands for retail presentation. Delhi NCR.',
    cat: 'Packaging',
    hero: 'Printed belly bands and wrap bands for branded product presentation',
    desc: 'Custom printed belly bands and wrap bands used to bundle folded garments, stack products and add brand presentation without full-box packaging. Printed in full colour on art card or kraft paper with matt or gloss lamination. Belly bands wrap around folded T-shirts, knitwear, bed linen and boxed products. Wrap bands can carry pricing, care or promotional messages. Die-cut to standard or custom shapes.',
    options: [['Material','Art Card, Kraft, Recycled Board'],['Printing','Offset, Digital'],['Finish','Matt, Gloss, UV'],['Shape','Standard Band, Die-cut Custom'],['Closure','Overlap, Tuck-in'],['Min. Order','On request']],
    related: [{name:'Printed Boxes',href:'printed-boxes.html'},{name:'Pouches & Button Bags',href:'pouches.html'},{name:'Printed Tissue Papers',href:'printed-tissue.html'}]
  },
  {
    file: 'printed-tissue.html',
    name: 'Printed Tissue Papers',
    title: 'Printed Tissue Papers Manufacturer Noida | Branded Tissue Paper | S3 Prints',
    meta: 'Branded printed tissue paper manufacturer in Noida. Custom tissue paper for premium product wrapping and unboxing experience. Delhi NCR supplier.',
    cat: 'Packaging',
    hero: 'Branded tissue paper for premium wrapping and unboxing experiences',
    desc: 'Branded printed tissue paper for premium product wrapping and an elevated unboxing experience. Available in white, coloured and custom-dyed tissue with single or multi-colour logo printing using eco-friendly inks. Used by fashion, jewellery, gifting and lifestyle brands to wrap products inside boxes and bags. Lightweight yet strong. Supplied in sheets or rolls. Full custom size and print available.',
    options: [['Paper Weight','17gsm, 20gsm, 25gsm'],['Printing','1–4 Colour Flexo'],['Colour','White, Custom Dyed'],['Supply Format','Sheets, Roll'],['Eco Option','Recycled & FSC options available'],['Min. Order','On request']],
    related: [{name:'Printed Boxes',href:'printed-boxes.html'},{name:'Pouches & Button Bags',href:'pouches.html'},{name:'Belly Bands',href:'belly-bands.html'}]
  },
  {
    file: 'stickers.html',
    name: 'Stickers',
    title: 'Stickers Manufacturer Noida | Paper, PVC & Self-Adhesive Stickers | S3 Prints',
    meta: 'Paper, PVC and self-adhesive sticker manufacturer in Noida. Custom stickers for product labelling, packaging and branding. Supplier in Delhi NCR.',
    cat: 'Marketing & Stationery',
    hero: 'Paper, PVC and self-adhesive stickers for products and packaging',
    desc: 'Custom stickers for products, packaging, branding, promotions and retail. We produce paper stickers, PVC stickers and self-adhesive labels in any size and shape with full-colour printing. Available in gloss, matt or transparent finishes. Applications include product seals, price stickers, promotional stickers, logo stickers and decorative labels. Die-cut to custom shapes. Printed in rolls or sheets.',
    options: [['Type','Paper, PVC, Transparent, Metallic'],['Adhesive','Permanent, Removable'],['Finish','Gloss, Matt, UV'],['Shape','Standard, Die-cut, Kiss-cut'],['Supply','Roll, Sheet'],['Min. Order','On request']],
    related: [{name:'Packaging Labels',href:'packaging-labels.html'},{name:'Price Tickets',href:'price-tickets.html'},{name:'Hang Tags',href:'hang-tags.html'}]
  },
  {
    file: 'price-tickets.html',
    name: 'Price Tickets & Clothing Tags',
    title: 'Price Tickets & Clothing Tags Manufacturer Noida | S3 Prints',
    meta: 'Price tickets and clothing tags manufacturer in Noida. Retail price tickets with barcodes, MRP and brand artwork for garment and retail brands. Delhi NCR.',
    cat: 'Marketing & Stationery',
    hero: 'Retail price tickets and clothing tags with barcodes and brand artwork',
    desc: 'Custom price tickets and clothing tags for retail garment brands, supermarkets and exporters. Printed with barcode, MRP, brand logo, product details and care information as required. Available on art card, kraft or synthetic material with offset or digital printing. Compatible with standard hang tag guns and pins. We also print price stickers, shelf labels and swing tags for retail use.',
    options: [['Material','Art Card, Kraft, Synthetic'],['Printing','Offset, Digital, Barcode'],['Information','MRP, Barcode, Logo, Size, Care'],['Attachment','Pin, String, Adhesive'],['Finish','Matt, Gloss'],['Min. Order','On request']],
    related: [{name:'Hang Tags',href:'hang-tags.html'},{name:'Stickers',href:'stickers.html'},{name:'Packaging Labels',href:'packaging-labels.html'}]
  },
  {
    file: 'marketing-print.html',
    name: 'Leaflets, Brochures & Posters',
    title: 'Leaflets, Brochures & Posters Printer Noida | Commercial Printing | S3 Prints',
    meta: 'Commercial printing of leaflets, brochures, inserts and posters in Noida. High-quality offset printing for marketing materials. Delhi NCR print supplier.',
    cat: 'Marketing & Stationery',
    hero: 'High-quality commercial printing for all your marketing materials',
    desc: 'High-quality commercial printing for all your marketing materials. We print leaflets, brochures, product catalogues, inserts, flyers and large-format posters. Full-colour offset printing on coated or uncoated paper with options for matt/gloss lamination, UV spot and folding. Ideal for product launches, exhibitions, retail promotions and B2B marketing. All design and pre-press handled in-house. Fast turnaround on standard formats.',
    options: [['Products','Leaflets, Brochures, Catalogues, Posters, Flyers'],['Paper','90–350gsm coated / uncoated'],['Printing','Full Colour Offset, Digital'],['Finish','Matt/Gloss Laminate, Spot UV'],['Sizes','A6, A5, A4, A3, Custom'],['Min. Order','On request']],
    related: [{name:'Packaging Labels',href:'packaging-labels.html'},{name:'Stickers',href:'stickers.html'},{name:'Printed Boxes',href:'printed-boxes.html'}]
  },
  {
    file: 'packaging-labels.html',
    name: 'Packaging Labels & Inserts',
    title: 'Packaging Labels & Inserts Manufacturer Noida | S3 Prints',
    meta: 'Packaging labels, garment labels, envelopes and product insert cards manufacturer in Noida. Custom printed labels for products and packaging. Delhi NCR.',
    cat: 'Marketing & Stationery',
    hero: 'Custom labels, insert cards and envelopes for retail and fashion brands',
    desc: 'Custom packaging labels, garment labels, envelopes and product insert cards for retail, e-commerce and fashion brands. We produce self-adhesive labels for boxes, bottles, pouches and retail shelves as well as insert cards with product information, care or promotional content. Labels available in paper, PVC and foil substrates with any size and finish. Envelopes printed with brand colours and logos.',
    options: [['Products','Box Labels, Bottle Labels, Insert Cards, Envelopes'],['Material','Paper, PVC, Foil'],['Printing','Offset, Digital, Flexo'],['Finish','Gloss, Matt, Foil'],['Supply','Roll, Sheet, Cut'],['Min. Order','On request']],
    related: [{name:'Stickers',href:'stickers.html'},{name:'Price Tickets',href:'price-tickets.html'},{name:'Printed Boxes',href:'printed-boxes.html'}]
  }
];

const outDir = path.join(__dirname, '..', 'products');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

products.forEach(p => {
  const html = buildPage(p);
  fs.writeFileSync(path.join(outDir, p.file), html, 'utf8');
  console.log('✓', p.file);
});

console.log('\nAll 12 product pages generated.');
