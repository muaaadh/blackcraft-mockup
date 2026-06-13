/* ============================================================
   BLACK CRAFT — shared catalogue data
   Used by the storefront, checkout and admin portal.
   ============================================================ */
window.BC = window.BC || {};

BC.CURRENCY = "MVR";

BC.CATEGORIES = [
  { id: "all",   label: "All products" },
  { id: "foam",  label: "Foam board cutouts" },
  { id: "print", label: "Print shop" }
];

BC.CAT_LABEL = { foam: "Foam cutouts", print: "Print shop" };

BC.PRODUCTS = [
  /* ---------------- Foam board cutouts ---------------- */
  {
    id: "foamboard",
    name: "Mounted Foam Board Print",
    cat: "foam",
    img: "assets/img/prod-foamboard.jpg",
    blurb: "Rigid 5mm board with an edge-to-edge matte print — built for menus, displays and signage.",
    badge: "Bestseller",
    unit: "board",
    options: [
      { label: '10 × 10 in', price: 180 },
      { label: '12 × 18 in', price: 260 },
      { label: '18 × 24 in', price: 340 },
      { label: '24 × 36 in', price: 520 }
    ],
    extra: { label: "Finish", choices: [ { label: "Matte", add: 0 }, { label: "Gloss laminate", add: 40 }, { label: "Anti-scratch laminate", add: 70 } ] }
  },
  {
    id: "standee",
    name: "Custom Foam Standee",
    cat: "foam",
    img: "assets/img/prod-standee.jpg",
    blurb: "Free-standing cut-to-shape figure or product replica. A showroom favourite for launches.",
    badge: "Popular",
    unit: "standee",
    options: [
      { label: 'Tabletop · 1 ft', price: 320 },
      { label: 'Small · 3 ft', price: 650 },
      { label: 'Medium · 5 ft', price: 980 },
      { label: 'Life-size · 6 ft', price: 1300 }
    ],
    extra: { label: "Base", choices: [ { label: "Fold-out easel", add: 0 }, { label: "Weighted floor base", add: 120 } ] }
  },
  {
    id: "letters",
    name: "3D Foam Letters",
    cat: "foam",
    img: "assets/img/prod-letters.jpg",
    blurb: "Dimensional cut letters in any font. Priced per character — pick a height, set the count.",
    unit: "letter",
    options: [
      { label: '4 in · per letter', price: 45 },
      { label: '8 in · per letter', price: 75 },
      { label: '12 in · per letter', price: 120 },
      { label: '18 in · per letter', price: 190 }
    ],
    extra: { label: "Face finish", choices: [ { label: "Painted matte", add: 0 }, { label: "Vinyl wrap colour", add: 15 }, { label: "Mirror / metallic", add: 35 } ] }
  },
  {
    id: "backdrop",
    name: "Event Backdrop / Media Wall",
    cat: "foam",
    img: "assets/img/prod-backdrop.jpg",
    blurb: "Step-and-repeat photo wall with a sturdy frame. Assembles in minutes, packs flat.",
    badge: "Events",
    unit: "wall",
    options: [
      { label: '6 × 6 ft', price: 1450 },
      { label: '8 × 8 ft', price: 1950 },
      { label: '10 × 8 ft', price: 2400 }
    ],
    extra: { label: "Frame", choices: [ { label: "Aluminium frame included", add: 0 }, { label: "Frame + spotlights", add: 350 } ] }
  },

  /* ---------------- Print shop ---------------- */
  {
    id: "banner",
    name: "Vinyl Banner",
    cat: "print",
    img: "assets/img/prod-banner.jpg",
    blurb: "Weatherproof 13oz vinyl, full-colour. Indoor or outdoor, hung in any orientation.",
    badge: "Bestseller",
    unit: "banner",
    options: [
      { label: '2 × 4 ft', price: 220 },
      { label: '3 × 6 ft', price: 420 },
      { label: '4 × 8 ft', price: 680 },
      { label: '4 × 12 ft', price: 940 }
    ],
    extra: { label: "Finishing", choices: [ { label: "Hemmed + eyelets", add: 0 }, { label: "Pole pockets", add: 60 } ] }
  },
  {
    id: "stickers",
    name: "Die-Cut Stickers",
    cat: "print",
    img: "assets/img/prod-stickers.jpg",
    blurb: "Kiss-cut to any shape with a peel-ready backing. Sold in packs, made to your artwork.",
    unit: "pack",
    options: [
      { label: 'Pack of 50', price: 150 },
      { label: 'Pack of 100', price: 250 },
      { label: 'Pack of 250', price: 520 },
      { label: 'Pack of 500', price: 900 }
    ],
    extra: { label: "Material", choices: [ { label: "Matte paper", add: 0 }, { label: "Waterproof vinyl", add: 60 }, { label: "Holographic", add: 120 } ] }
  },
  {
    id: "cards",
    name: "Business Cards",
    cat: "print",
    img: "assets/img/prod-businesscards.jpg",
    blurb: "Premium 350gsm stock, double-sided. The first handshake your brand makes.",
    badge: "Popular",
    unit: "box",
    options: [
      { label: 'Box of 100', price: 120 },
      { label: 'Box of 250', price: 240 },
      { label: 'Box of 500', price: 390 },
      { label: 'Box of 1000', price: 650 }
    ],
    extra: { label: "Finish", choices: [ { label: "Matte lamination", add: 0 }, { label: "Soft-touch velvet", add: 90 }, { label: "Spot-UV detail", add: 140 } ] }
  },
  {
    id: "poster",
    name: "Posters",
    cat: "print",
    img: "assets/img/prod-poster.jpg",
    blurb: "Gallery-grade large-format prints with rich, accurate colour on heavyweight paper.",
    unit: "poster",
    options: [
      { label: 'A3 · 29 × 42 cm', price: 90 },
      { label: 'A2 · 42 × 59 cm', price: 150 },
      { label: 'A1 · 59 × 84 cm', price: 240 },
      { label: 'A0 · 84 × 118 cm', price: 380 }
    ],
    extra: { label: "Paper", choices: [ { label: "Satin", add: 0 }, { label: "Matte fine-art", add: 30 }, { label: "Photo gloss", add: 30 } ] }
  },
  {
    id: "flyers",
    name: "Flyers & Brochures",
    cat: "print",
    img: "assets/img/prod-flyers.jpg",
    blurb: "Crisp A5 / A4 marketing pieces, optionally folded. Great for menus and promos.",
    unit: "set",
    options: [
      { label: '100 flyers', price: 180 },
      { label: '250 flyers', price: 320 },
      { label: '500 flyers', price: 520 },
      { label: '1000 flyers', price: 850 }
    ],
    extra: { label: "Fold", choices: [ { label: "Flat (no fold)", add: 0 }, { label: "Bi-fold", add: 40 }, { label: "Tri-fold", add: 60 } ] }
  },
  {
    id: "canvas",
    name: "Canvas Print",
    cat: "print",
    img: "assets/img/prod-canvas.jpg",
    blurb: "Your photo or design gallery-wrapped on real artist canvas, ready to hang.",
    unit: "canvas",
    options: [
      { label: '12 × 16 in', price: 260 },
      { label: '16 × 24 in', price: 420 },
      { label: '24 × 36 in', price: 690 }
    ],
    extra: { label: "Wrap depth", choices: [ { label: "Slim · 2 cm", add: 0 }, { label: "Deep · 4 cm", add: 80 } ] }
  },
  {
    id: "apparel",
    name: "Custom Apparel Print",
    cat: "print",
    img: "assets/img/prod-apparel.jpg",
    blurb: "T-shirts, hoodies and caps printed with your artwork — from one-offs to team kits.",
    badge: "New",
    unit: "piece",
    options: [
      { label: 'T-shirt', price: 140 },
      { label: 'Polo shirt', price: 190 },
      { label: 'Hoodie', price: 320 },
      { label: 'Cap', price: 110 }
    ],
    extra: { label: "Print method", choices: [ { label: "DTG digital", add: 0 }, { label: "Screen print", add: 25 }, { label: "Vinyl heat-press", add: 20 } ] }
  }
];

BC.getProduct = function (id) { return BC.PRODUCTS.find(function (p) { return p.id === id; }); };
