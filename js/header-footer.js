/* Shared header/footer injector for inner pages */
/* Call injectLayout(activePageHref) at top of each page body */

function getHeader(activePage) {
  return `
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
        <nav id="main-nav" aria-label="Main navigation">
          <ul>
            <li><a href="../index.html">Home</a></li>
            <li class="dropdown">
              <a href="../products.html" ${activePage==='products'?'class="active"':''}>Our Products</a>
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
                <li><a href="stickers.html">Stickers (Paper, PVC, Self-Adhesive)</a></li>
                <li><a href="price-tickets.html">Price Tickets &amp; Clothing Tags</a></li>
                <li><a href="marketing-print.html">Leaflets, Brochures &amp; Posters</a></li>
                <li><a href="packaging-labels.html">Packaging Labels &amp; Inserts</a></li>
              </ul>
            </li>
            <li><a href="../services.html" ${activePage==='services'?'class="active"':''}>Services</a></li>
            <li><a href="../about.html" ${activePage==='about'?'class="active"':''}>About Us</a></li>
            <li><a href="../clients.html" ${activePage==='clients'?'class="active"':''}>Our Clients</a></li>
            <li><a href="../contact.html" ${activePage==='contact'?'class="active"':''}>Contact</a></li>
            <li><a href="../enquiry.html" class="btn-primary" style="padding:0.45rem 1.1rem;font-size:0.88rem;">Get a Quote</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>`;
}

function getFooter() {
  return `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>S3 Prints</h4>
          <p>Premium Printing &amp; Packaging. Manufacturer and wholesale supplier of hang tags, labels, boxes and marketing print. Serving Delhi NCR.</p>
          <p style="margin-top:0.8rem;">
            <a href="mailto:bisht.ssprint@gmail.com">bisht.ssprint@gmail.com</a><br>
            <a href="mailto:s.saishaktiprint@gmail.com">s.saishaktiprint@gmail.com</a>
          </p>
        </div>
        <div class="footer-col">
          <h4>Products</h4>
          <ul>
            <li><a href="hang-tags.html">Hang Tags</a></li>
            <li><a href="wash-care-labels.html">Wash Care Labels</a></li>
            <li><a href="woven-labels.html">Woven Labels</a></li>
            <li><a href="printed-boxes.html">Printed Boxes</a></li>
            <li><a href="stickers.html">Stickers</a></li>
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
            <li><a href="tel:+919971692539">📱 +91 99716 92539</a></li>
            <li style="color:#ccc;font-size:0.88rem;margin-top:0.5rem;">E-45, 1st Floor<br>Sector-8, Noida</li>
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
    <a href="https://wa.me/919911029669?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
       class="fab fab-whatsapp" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </a>
    <a href="tel:+919911029669" class="fab fab-call" aria-label="Call us">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
    </a>
  </div>`;
}
