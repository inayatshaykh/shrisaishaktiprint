/*
 * SHRI SAI SHAKTI PRINT - Admin Data Store
 * localStorage key: sssp_data
 * Schema version: 4
 */

var DB_KEY = "sssp_data";
var DB_VERSION = 4;

// Wipe stale schema immediately before anything else loads
(function() {
  try {
    var raw = localStorage.getItem(DB_KEY);
    if (!raw) return;
    var d = JSON.parse(raw);
    if (!d.version || d.version < DB_VERSION) {
      localStorage.removeItem(DB_KEY);
    }
  } catch(e) {
    localStorage.removeItem(DB_KEY);
  }
}());

var DEFAULT_DATA = {
  version: 4,
  settings: {
    siteName: "Shri Sai Shakti Print",
    tagline: "All Kinds of Printing & Packaging Works",
    phone1: "+91 9911029669",
    phone2: "+91 9971692539",
    officePhone: "0120-4139491",
    email1: "bisht.ssprint@gmail.com",
    email2: "s.saishaktiprint@gmail.com",
    address: "E-45, 1st Floor, Sector-8, Noida",
    whatsapp: "919911029669",
    gaId: "GA_MEASUREMENT_ID",
    pixelId: "PIXEL_ID",
    formspreeId: "YOUR_FORM_ID"
  },
  carousel: [
    {
      id: "slide-1",
      heading: "Premium Hang Tags & Garment Labels",
      subtext: "Custom manufactured for apparel brands and exporters across Delhi NCR.",
      buttonLabel: "View Products",
      buttonLink: "../products.html",
      image: "../images/hang-tags.jpg",
      active: true
    },
    {
      id: "slide-2",
      heading: "Custom Packaging & Printed Boxes",
      subtext: "Printed boxes, pouches, tissue papers and belly bands for your brand.",
      buttonLabel: "Explore Products",
      buttonLink: "../products.html",
      image: "../images/printed-boxes.jpg",
      active: true
    }
  ],
  categories: [
    { id: "garment",   name: "Garment Trims",          slug: "garment",   order: 1 },
    { id: "packaging", name: "Packaging",               slug: "packaging", order: 2 },
    { id: "marketing", name: "Marketing & Stationery",  slug: "marketing", order: 3 }
  ],
  products: [
    { id: "hang-tags",             name: "Hang Tags",                    category: "garment",   slug: "hang-tags",             description: "Custom-shaped hang tags in paper, kraft, foil and specialty finishes.",              image: "../images/hang-tags.jpg",          active: true, order: 1,  options: [["Material","Art Card, Kraft, Foil"],["Printing","Offset, Digital"],["Finish","Matt, Gloss, UV"],["Min. Order","On request"]] },
    { id: "wash-care-labels",      name: "Wash Care Labels",             category: "garment",   slug: "wash-care-labels",      description: "Printed and woven wash care labels meeting ISO care symbol standards.",             image: "../images/wash-care-labels.jpg",   active: true, order: 2,  options: [["Material","Satin, Cotton, Twill"],["Standard","ISO 3758"],["Supply","Roll, Cut Pack"],["Min. Order","On request"]] },
    { id: "woven-labels",          name: "Woven Labels",                 category: "garment",   slug: "woven-labels",          description: "Damask, satin and taffeta woven labels with fine-detail weaving.",                  image: "../images/woven-labels.jpg",       active: true, order: 3,  options: [["Weave","Damask, Satin, Taffeta"],["Fold","Cut, End Fold, Centre Fold"],["Colours","Up to 8"],["Min. Order","On request"]] },
    { id: "heat-transfer-stickers",name: "Heat Transfer Stickers",       category: "garment",   slug: "heat-transfer-stickers",description: "Iron-on heat transfer labels for t-shirts, sportswear and activewear.",             image: "../images/heat-transfer.jpg",      active: true, order: 4,  options: [["Type","Standard, PVC-Free"],["Application","Heat Press 160-180C"],["Washability","40+ cycles"],["Min. Order","On request"]] },
    { id: "printed-boxes",         name: "Printed Boxes",                category: "packaging", slug: "printed-boxes",         description: "Custom corrugated, rigid and folding carton boxes with full-colour printing.",       image: "../images/printed-boxes.jpg",      active: true, order: 5,  options: [["Box Type","Corrugated, Rigid, Folding"],["Printing","Offset, Digital"],["Finish","Laminate, Foil, Emboss"],["Min. Order","On request"]] },
    { id: "pouches",               name: "Pouches & Button Bags",        category: "packaging", slug: "pouches",               description: "Printed pouches and button bags for garment accessories and retail use.",            image: "../images/pouches.jpg",            active: true, order: 6,  options: [["Material","Paper, Non-woven, Poly"],["Closure","Zip, Velcro, Drawstring"],["Printing","Offset, Screen"],["Min. Order","On request"]] },
    { id: "belly-bands",           name: "Belly Bands & Wrap Bands",     category: "packaging", slug: "belly-bands",           description: "Custom printed bands to bundle folded garments with brand presentation.",            image: "../images/belly-bands.jpg",        active: true, order: 7,  options: [["Material","Art Card, Kraft"],["Finish","Matt, Gloss, UV"],["Shape","Standard, Die-cut"],["Min. Order","On request"]] },
    { id: "printed-tissue",        name: "Printed Tissue Papers",        category: "packaging", slug: "printed-tissue",        description: "Branded tissue paper for premium product wrapping and unboxing.",                   image: "../images/tissue.jpg",             active: true, order: 8,  options: [["Weight","17gsm, 20gsm, 25gsm"],["Printing","1-4 Colour Flexo"],["Supply","Sheets, Roll"],["Min. Order","On request"]] },
    { id: "stickers",              name: "Stickers",                     category: "marketing", slug: "stickers",              description: "Paper, PVC and self-adhesive stickers for products and packaging.",                  image: "../images/stickers.jpg",           active: true, order: 9,  options: [["Type","Paper, PVC, Transparent"],["Adhesive","Permanent, Removable"],["Finish","Gloss, Matt, UV"],["Min. Order","On request"]] },
    { id: "price-tickets",         name: "Price Tickets & Clothing Tags",category: "marketing", slug: "price-tickets",         description: "Retail price tickets with barcodes, MRP and brand artwork.",                        image: "../images/price-tickets.jpg",      active: true, order: 10, options: [["Material","Art Card, Kraft, Synthetic"],["Info","MRP, Barcode, Logo"],["Attachment","Pin, String"],["Min. Order","On request"]] },
    { id: "marketing-print",       name: "Leaflets, Brochures & Posters",category: "marketing", slug: "marketing-print",       description: "High-quality commercial printing for leaflets, brochures and posters.",              image: "../images/brochures.jpg",          active: true, order: 11, options: [["Products","Leaflets, Brochures, Posters"],["Paper","90-350gsm"],["Finish","Laminate, Spot UV"],["Min. Order","On request"]] },
    { id: "packaging-labels",      name: "Packaging Labels & Inserts",   category: "marketing", slug: "packaging-labels",      description: "Custom labels, insert cards and envelopes for retail and fashion brands.",           image: "../images/packaging-labels.jpg",   active: true, order: 12, options: [["Products","Box Labels, Insert Cards"],["Material","Paper, PVC, Foil"],["Supply","Roll, Sheet"],["Min. Order","On request"]] }
  ],
  clients: [
    { id: "c1",  name: "Beaumanoir India Pvt. Ltd.",        type: "Buying House",       active: true },
    { id: "c2",  name: "Inmark Export Ltd.",                type: "Export House",       active: true },
    { id: "c3",  name: "Radnik Exports",                   type: "Garment Exporter",   active: true },
    { id: "c4",  name: "Mirza International Ltd.",          type: "Footwear & Fashion", active: true },
    { id: "c5",  name: "Super House Ltd.",                  type: "Leather & Garments", active: true },
    { id: "c6",  name: "Rashmi Fashion Bags",              type: "Fashion Accessories", active: true },
    { id: "c7",  name: "Unicharm",                         type: "Consumer Products",  active: true },
    { id: "c8",  name: "Bio World Buying House",           type: "Buying House",       active: true },
    { id: "c9",  name: "New Delhi Export House",           type: "Export House",       active: true },
    { id: "c10", name: "Body Care International",          type: "Personal Care",      active: true },
    { id: "c11", name: "KGS Sourcing India Pvt. Ltd.",     type: "Buying House",       active: true },
    { id: "c12", name: "Parfoise Buyer",                   type: "International Buyer",active: true },
    { id: "c13", name: "Vishal Mega Mart",                 type: "Retail Chain",       active: true }
  ],
  enquiries: [
    { id: "e1", name: "Rohit Sharma",  email: "rohit@example.com",  phone: "+91 98765 43210", company: "RS Garments",   product: "Hang Tags",         quantity: "5000 pcs",  date: "2025-02-15", message: "Need custom hang tags with foil stamping.", status: "new",     created: "2025-02-10T10:30:00" },
    { id: "e2", name: "Priya Mehta",   email: "priya@example.com",  phone: "+91 91234 56789", company: "Priya Fashion", product: "Wash Care Labels",  quantity: "10000 pcs", date: "2025-02-20", message: "Looking for satin labels with ISO symbols.", status: "replied", created: "2025-02-11T14:15:00" },
    { id: "e3", name: "Amit Gupta",    email: "amit@example.com",   phone: "+91 99887 76655", company: "Gupta Exports", product: "Printed Boxes",     quantity: "2000 pcs",  date: "2025-03-01", message: "Rigid gift boxes for footwear brand.", status: "new",     created: "2025-02-12T09:00:00" },
    { id: "e4", name: "Sunita Verma",  email: "sunita@example.com", phone: "+91 88776 65544", company: "SV Retail",     product: "Stickers",          quantity: "20000 pcs", date: "2025-02-28", message: "PVC stickers for product labelling.", status: "closed",  created: "2025-02-09T11:45:00" },
    { id: "e5", name: "Deepak Jain",   email: "deepak@example.com", phone: "+91 77665 54433", company: "Jain Textiles", product: "Woven Labels",      quantity: "15000 pcs", date: "2025-03-05", message: "Damask labels for premium knitwear.", status: "new",     created: "2025-02-13T16:20:00" }
  ],
  users: [
    { id: "u1", name: "Admin", email: "admin@shrisaishaktiprint.in", role: "admin", active: true, created: "2025-01-01" }
  ]
};

function dbLoad() {
  try {
    var raw = localStorage.getItem(DB_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    return JSON.parse(raw);
  } catch(e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function dbSave(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}

function dbReset() {
  localStorage.removeItem(DB_KEY);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// Seed on first run
(function() {
  if (!localStorage.getItem(DB_KEY)) {
    dbSave(JSON.parse(JSON.stringify(DEFAULT_DATA)));
  }
}());
