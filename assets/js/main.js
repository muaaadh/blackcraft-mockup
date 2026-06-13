/* ============================================================
   BLACK CRAFT — front-of-house script
   Layout injection · cart · product customiser · checkout
   ============================================================ */
(function () {
  "use strict";
  var BC = window.BC;
  var CART_KEY = "bc_cart";
  var ORDER_KEY = "bc_orders";

  /* ---------------- icons ---------------- */
  var I = {
    logo:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    cart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.2l2.2 12.2a1.7 1.7 0 0 0 1.7 1.4h8.7a1.7 1.7 0 0 0 1.7-1.3L21 7H5.3"/></svg>',
    menu:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="14" y2="17"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    star:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    file:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    pin:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    bag:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    ig:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    fb:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',
    wa:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.3-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-2s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.2 5.3 5.3 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4 5 5 0 0 0 2.3.5 2 2 0 0 0 1.3-.9 1.6 1.6 0 0 0 .1-.9c-.1-.1-.3-.2-.6-.3z"/></svg>'
  };
  BC.I = I;

  /* ---------------- helpers ---------------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function money(n) { return BC.CURRENCY + " " + Number(Math.round(n)).toLocaleString("en-US"); }
  BC.money = money;
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------------- cart store ---------------- */
  function readCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } }
  function writeCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); }
  BC.readCart = readCart;
  function cartQty() { return readCart().reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartSubtotal() { return readCart().reduce(function (n, i) { return n + i.price * i.qty; }, 0); }

  function addToCart(item) {
    var cart = readCart();
    var found = cart.find(function (i) { return i.key === item.key; });
    if (found) found.qty += item.qty; else cart.push(item);
    writeCart(cart);
  }
  function setQty(key, qty) {
    var cart = readCart();
    var it = cart.find(function (i) { return i.key === key; });
    if (!it) return;
    it.qty = Math.max(1, qty);
    writeCart(cart); renderDrawer();
  }
  function removeItem(key) {
    writeCart(readCart().filter(function (i) { return i.key !== key; }));
    renderDrawer();
  }

  function updateCartCount() {
    var q = cartQty();
    $all("#cartCount").forEach(function (b) {
      b.textContent = q;
      b.setAttribute("data-empty", q === 0 ? "true" : "false");
    });
  }

  /* ============================================================
     LAYOUT INJECTION
     ============================================================ */
  var NAV = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "Gallery", href: "index.html#gallery" },
    { label: "Marketing", href: "marketing.html", page: "marketing" },
    { label: "Contact", href: "marketing.html#contact" }
  ];

  function buildHeader(page) {
    var links = NAV.map(function (l) {
      var active = l.page && l.page === page ? " active" : "";
      return '<a class="' + active.trim() + '" href="' + l.href + '">' + l.label + "</a>";
    }).join("");

    return '' +
    '<div class="mockbar"><div class="container">' +
      '<span class="dot"></span>' +
      '<span><b>Mockup preview</b> — built by Dheemi for Black&nbsp;Craft. Not a live store.</span>' +
      '<a class="admin-link" href="admin.html">Admin portal ' + I.arrow + '</a>' +
    '</div></div>' +
    '<header class="nav"><div class="container"><div class="nav-inner">' +
      '<a class="brand" href="index.html"><span class="mark">' + I.logo + '</span>' +
        '<span class="brand-text">BLACK&nbsp;CRAFT<small>Foam · Print</small></span></a>' +
      '<nav class="nav-links">' + links + '</nav>' +
      '<div class="nav-actions">' +
        '<a class="btn btn-ghost btn-sm btn-desktop" href="marketing.html#contact">Get a quote</a>' +
        '<button class="cart-btn" id="cartOpen" aria-label="Open cart">' + I.cart +
          '<span class="cart-count" id="cartCount" data-empty="true">0</span></button>' +
        '<button class="burger" id="burgerBtn" aria-label="Open menu">' + I.menu + '</button>' +
      '</div>' +
    '</div></div></header>';
  }

  function buildMobileMenu() {
    var links = NAV.map(function (l) {
      return '<a class="mm-link" href="' + l.href + '">' + l.label + " " + I.arrow + "</a>";
    }).join("");
    return '<div class="mobile-menu" id="mobileMenu"><div class="scrim" data-close></div>' +
      '<div class="panel"><div class="mm-head">' +
        '<a class="brand" href="index.html"><span class="mark">' + I.logo + '</span>' +
          '<span class="brand-text">BLACK&nbsp;CRAFT<small>Foam · Print</small></span></a>' +
        '<button class="close-x" data-close aria-label="Close menu">' + I.close + '</button></div>' +
        links +
        '<div class="mm-foot"><a class="btn btn-primary btn-block" href="shop.html">Browse the shop ' + I.arrow + '</a>' +
        '<a class="btn btn-ghost btn-block" href="admin.html">Open admin portal</a></div>' +
      '</div></div>';
  }

  function buildFooter() {
    return '<footer class="footer" id="site-contact"><div class="container">' +
    '<div class="footer-grid">' +
      '<div class="f-brandcol">' +
        '<a class="brand" href="index.html"><span class="mark">' + I.logo + '</span>' +
          '<span class="brand-text">BLACK&nbsp;CRAFT<small>Foam · Print</small></span></a>' +
        '<p class="f-about">Foam board cutouts &amp; a full print shop under one roof in Malé. From a single sticker to a stadium-size media wall — we cut, print and finish it in-house.</p>' +
        '<div class="f-social">' +
          '<a href="#" aria-label="Instagram">' + I.ig + '</a>' +
          '<a href="#" aria-label="Facebook">' + I.fb + '</a>' +
          '<a href="#" aria-label="WhatsApp">' + I.wa + '</a></div>' +
      '</div>' +
      '<div><h4>Foam cutouts</h4><ul>' +
        '<li><a href="shop.html#foam">Foam board prints</a></li>' +
        '<li><a href="shop.html#foam">Custom standees</a></li>' +
        '<li><a href="shop.html#foam">3D foam letters</a></li>' +
        '<li><a href="shop.html#foam">Event backdrops</a></li></ul></div>' +
      '<div><h4>Print shop</h4><ul>' +
        '<li><a href="shop.html#print">Vinyl banners</a></li>' +
        '<li><a href="shop.html#print">Stickers</a></li>' +
        '<li><a href="shop.html#print">Business cards</a></li>' +
        '<li><a href="shop.html#print">Posters &amp; flyers</a></li></ul></div>' +
      '<div class="f-contactcol"><h4>Get in touch</h4><ul class="f-contact">' +
        '<li>' + I.pin + '<span>Lot 10391, Industrial Village,<br>Malé, Maldives</span></li>' +
        '<li>' + I.phone + '<span>+960 330-7788</span></li>' +
        '<li>' + I.mail + '<span>hello@blackcraft.mv</span></li>' +
        '<li>' + I.clock + '<span>Sun–Thu · 9:00–18:00</span></li></ul></div>' +
    '</div>' +
    '<div class="footer-bottom">' +
      '<span>© <span id="yr"></span> Black Craft Maldives — all rights reserved.</span>' +
      '<span class="made">Mockup crafted by <b>Dheemi</b></span>' +
    '</div></div></footer>';
  }

  /* ---------------- drawer + modal shells ---------------- */
  function buildShells() {
    var cd = el("div", { class: "cart-drawer", id: "cartDrawer" });
    cd.innerHTML = '<div class="scrim" data-close></div><div class="panel">' +
      '<div class="cd-head"><h3>Your cart</h3>' +
      '<button class="close-x" data-close aria-label="Close cart">' + I.close + '</button></div>' +
      '<div class="cd-items" id="cdItems"></div>' +
      '<div class="cd-foot" id="cdFoot"></div></div>';
    document.body.appendChild(cd);

    var modal = el("div", { class: "modal", id: "modalRoot" });
    modal.innerHTML = '<div class="scrim" data-close></div><div id="modalDialog"></div>';
    document.body.appendChild(modal);

    var tw = el("div", { class: "toast-wrap", id: "toastWrap" });
    document.body.appendChild(tw);
  }

  /* ---------------- toasts ---------------- */
  function toast(msg, warn) {
    var t = el("div", { class: "toast" + (warn ? " warn" : "") },
      '<span class="t-ic">' + (warn ? "!" : I.check) + "</span><span>" + msg + "</span>");
    $("#toastWrap").appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transform = "translateY(10px)"; t.style.transition = "all .3s"; }, 2400);
    setTimeout(function () { t.remove(); }, 2800);
  }
  BC.toast = toast;

  /* ============================================================
     MOBILE MENU + DRAWER + MODAL open/close
     ============================================================ */
  function openOverlay(node) { node.setAttribute("data-open", "true"); document.body.style.overflow = "hidden"; }
  function closeOverlay(node) { node.setAttribute("data-open", "false"); document.body.style.overflow = ""; }

  function wireOverlays() {
    var menu = $("#mobileMenu"), drawer = $("#cartDrawer"), modal = $("#modalRoot");
    $("#burgerBtn") && $("#burgerBtn").addEventListener("click", function () { openOverlay(menu); });
    $("#cartOpen") && $("#cartOpen").addEventListener("click", function () { renderDrawer(); openOverlay(drawer); });

    [menu, drawer, modal].forEach(function (node) {
      if (!node) return;
      $all("[data-close]", node).forEach(function (b) {
        b.addEventListener("click", function () { closeOverlay(node); });
      });
    });
    // mobile menu links close on click
    $all(".mm-link", menu).forEach(function (a) { a.addEventListener("click", function () { closeOverlay(menu); }); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { [menu, drawer, modal].forEach(function (n) { if (n) closeOverlay(n); }); }
    });
  }
  BC.openModal = function () { openOverlay($("#modalRoot")); };
  BC.closeModal = function () { closeOverlay($("#modalRoot")); };

  /* ============================================================
     CART DRAWER render
     ============================================================ */
  function renderDrawer() {
    var items = readCart();
    var box = $("#cdItems"), foot = $("#cdFoot");
    if (!box) return;
    if (!items.length) {
      box.innerHTML = '<div class="cd-empty">' + I.bag + '<div><b>Your cart is empty</b><br><span class="muted">Add a product to get started.</span></div>' +
        '<a class="btn btn-primary btn-sm" href="shop.html">Browse the shop</a></div>';
      foot.innerHTML = "";
      return;
    }
    box.innerHTML = items.map(function (it) {
      return '<div class="cart-line">' +
        '<div class="cl-img"><img src="' + it.img + '" alt="" loading="lazy"></div>' +
        '<div class="cl-info"><b>' + it.name + '</b><span>' + it.spec + '</span>' +
          '<span class="cl-controls"><button data-dec="' + it.key + '" aria-label="Decrease">−</button>' +
          '<em>' + it.qty + '</em>' +
          '<button data-inc="' + it.key + '" aria-label="Increase">+</button></span></div>' +
        '<div class="cl-right"><div class="lt">' + money(it.price * it.qty) + '</div>' +
          '<button class="rm" data-rm="' + it.key + '">Remove</button></div>' +
      '</div>';
    }).join("");

    foot.innerHTML =
      '<div class="cd-row"><span class="muted">Subtotal</span><span>' + money(cartSubtotal()) + '</span></div>' +
      '<div class="cd-row total"><span>Total</span><span>' + money(cartSubtotal()) + '</span></div>' +
      '<a class="btn btn-primary btn-block" href="checkout.html">Checkout ' + I.arrow + '</a>' +
      '<p class="muted" style="font-size:.78rem;text-align:center;margin-top:-2px">Demo cart — no payment is taken.</p>';

    $all("[data-inc]", box).forEach(function (b) { b.onclick = function () { var k = b.getAttribute("data-inc"); var i = readCart().find(function (x) { return x.key === k; }); setQty(k, i.qty + 1); }; });
    $all("[data-dec]", box).forEach(function (b) { b.onclick = function () { var k = b.getAttribute("data-dec"); var i = readCart().find(function (x) { return x.key === k; }); setQty(k, i.qty - 1); }; });
    $all("[data-rm]", box).forEach(function (b) { b.onclick = function () { removeItem(b.getAttribute("data-rm")); }; });
  }

  /* ============================================================
     PRODUCT CUSTOMISE MODAL
     ============================================================ */
  function openProduct(id) {
    var p = BC.getProduct(id);
    if (!p) return;
    var state = { opt: 0, extra: 0, qty: 1 };

    function unitPrice() {
      var base = p.options[state.opt].price;
      var add = p.extra ? p.extra.choices[state.extra].add : 0;
      return base + add;
    }

    function html() {
      var optsHtml = p.options.map(function (o, idx) {
        return '<div class="opt" data-opt="' + idx + '" data-active="' + (idx === state.opt) + '">' +
          '<span class="o-name">' + o.label + '</span><span class="o-price">' + money(o.price) + '</span></div>';
      }).join("");

      var extraHtml = "";
      if (p.extra) {
        extraHtml = '<div class="field"><label>' + p.extra.label + '</label><select class="input" id="pmExtra">' +
          p.extra.choices.map(function (c, idx) {
            return '<option value="' + idx + '"' + (idx === state.extra ? " selected" : "") + '>' +
              c.label + (c.add ? "  (+" + money(c.add) + ")" : "") + '</option>';
          }).join("") + '</select></div>';
      }

      return '<div class="dialog"><button class="modal-close" data-close>' + I.close + '</button>' +
        '<div class="pm-grid"><div class="pm-media"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
        '<div class="pm-body">' +
          '<span class="cat">' + BC.CAT_LABEL[p.cat] + '</span>' +
          '<h3>' + p.name + '</h3>' +
          '<p class="blurb">' + p.blurb + '</p>' +
          '<div class="field"><label>Choose a size / option</label><div class="opt-grid" id="pmOpts">' + optsHtml + '</div></div>' +
          extraHtml +
          '<div class="field"><label>Quantity <span class="hint">(per ' + p.unit + ')</span></label>' +
            '<div class="qty"><button id="qMinus" aria-label="Decrease">−</button>' +
            '<input id="qInput" type="number" min="1" value="' + state.qty + '" inputmode="numeric"><button id="qPlus" aria-label="Increase">+</button></div></div>' +
          '<div class="field"><label>Design notes <span class="hint">(optional)</span></label>' +
            '<textarea class="input" id="pmNotes" rows="2" placeholder="Tell us colours, deadline, or anything we should know…"></textarea></div>' +
          '<div class="pm-footer"><div class="pm-total"><span>Total</span><b id="pmTotal">' + money(unitPrice() * state.qty) + '</b></div>' +
            '<button class="btn btn-primary btn-lg" id="pmAdd">Add to cart ' + I.cart + '</button></div>' +
          '<p class="muted" style="font-size:.78rem">You can upload your artwork at checkout.</p>' +
        '</div></div></div>';
    }

    var dlg = $("#modalDialog");
    dlg.innerHTML = html();
    BC.openModal();

    function refreshTotal() { $("#pmTotal").textContent = money(unitPrice() * state.qty); }

    $all("#pmOpts .opt").forEach(function (o) {
      o.onclick = function () {
        state.opt = parseInt(o.getAttribute("data-opt"), 10);
        $all("#pmOpts .opt").forEach(function (x) { x.setAttribute("data-active", x === o); });
        refreshTotal();
      };
    });
    if (p.extra) $("#pmExtra").onchange = function () { state.extra = parseInt(this.value, 10); refreshTotal(); };
    $("#qMinus").onclick = function () { state.qty = Math.max(1, state.qty - 1); $("#qInput").value = state.qty; refreshTotal(); };
    $("#qPlus").onclick = function () { state.qty += 1; $("#qInput").value = state.qty; refreshTotal(); };
    $("#qInput").oninput = function () { state.qty = Math.max(1, parseInt(this.value, 10) || 1); refreshTotal(); };

    $("#pmAdd").onclick = function () {
      var optLabel = p.options[state.opt].label;
      var extraLabel = p.extra ? p.extra.choices[state.extra].label : "";
      var notes = $("#pmNotes").value.trim();
      var spec = optLabel + (extraLabel && p.extra.choices[state.extra].add >= 0 ? " · " + extraLabel : "");
      var key = p.id + "|" + optLabel + "|" + extraLabel;
      addToCart({
        key: key, id: p.id, name: p.name, img: p.img,
        spec: spec, notes: notes, unit: p.unit,
        price: unitPrice(), qty: state.qty
      });
      BC.closeModal();
      toast(state.qty + " × " + p.name + " added to cart");
      renderDrawer();
    };
  }
  BC.openProduct = openProduct;

  /* ============================================================
     PRODUCT CARD markup (shop + featured)
     ============================================================ */
  function productCard(p) {
    var badge = p.badge ? '<span class="tag ' + (p.badge === "New" || p.badge === "Events" ? "hot" : "") + '">' + p.badge + '</span>' : "";
    return '<article class="product-card" data-cat="' + p.cat + '">' +
      '<div class="thumb">' + badge +
        '<span class="cat-chip">' + BC.CAT_LABEL[p.cat] + '</span>' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></div>' +
      '<div class="pc-body"><h3>' + p.name + '</h3>' +
        '<p class="blurb">' + p.blurb + '</p>' +
        '<div class="pc-meta"><div class="price"><span class="cur">from</span>' + money(p.options[0].price).replace(BC.CURRENCY + " ", BC.CURRENCY + " ") +
          '<small>' + BC.CURRENCY + ' / ' + p.unit + '</small></div>' +
          '<button class="btn btn-primary btn-sm" data-open-product="' + p.id + '">Customise</button></div>' +
      '</div></article>';
  }

  function wireProductButtons(scope) {
    $all("[data-open-product]", scope).forEach(function (b) {
      b.onclick = function () { openProduct(b.getAttribute("data-open-product")); };
    });
  }

  /* ---------------- featured (home) ---------------- */
  function renderFeatured() {
    var box = $("#featuredGrid");
    if (!box) return;
    var ids = (box.getAttribute("data-ids") || "").split(",");
    box.innerHTML = ids.map(function (id) { var p = BC.getProduct(id.trim()); return p ? productCard(p) : ""; }).join("");
    wireProductButtons(box);
  }

  /* ---------------- shop ---------------- */
  function renderShop() {
    var grid = $("#shopGrid");
    if (!grid) return;
    var current = "all";
    var hash = (location.hash || "").replace("#", "");
    if (hash === "foam" || hash === "print") current = hash;

    var bar = $("#shopFilters");
    bar.innerHTML = BC.CATEGORIES.map(function (c) {
      return '<button class="filter-btn' + (c.id === current ? " active" : "") + '" data-filter="' + c.id + '">' + c.label + '</button>';
    }).join("");

    function draw(cat) {
      var list = BC.PRODUCTS.filter(function (p) { return cat === "all" || p.cat === cat; });
      grid.innerHTML = list.map(productCard).join("");
      wireProductButtons(grid);
      var cEl = $("#shopCount");
      if (cEl) cEl.innerHTML = "<b>" + list.length + "</b> product" + (list.length === 1 ? "" : "s");
    }
    draw(current);

    $all(".filter-btn", bar).forEach(function (b) {
      b.onclick = function () {
        current = b.getAttribute("data-filter");
        $all(".filter-btn", bar).forEach(function (x) { x.classList.toggle("active", x === b); });
        draw(current);
      };
    });
  }

  /* ============================================================
     CHECKOUT
     ============================================================ */
  function renderCheckout() {
    var root = $("#checkoutRoot");
    if (!root) return;
    var items = readCart();

    if (!items.length) {
      root.innerHTML = '<div class="empty-state"><div class="es-ic">' + I.bag + '</div>' +
        '<h3>Your cart is empty</h3><p>Add a few products from the shop and they’ll show up here, ready to customise and order.</p>' +
        '<a class="btn btn-primary" href="shop.html">Browse the shop ' + I.arrow + '</a></div>';
      return;
    }

    var DELIVERY_FREE_OVER = 1500, DELIVERY_FEE = 75;
    function subtotal() { return cartSubtotal(); }
    function delivery() { return subtotal() >= DELIVERY_FREE_OVER ? 0 : DELIVERY_FEE; }
    function total() { return subtotal() + delivery(); }
    var uploaded = []; // {name,size,isImg,src}

    root.innerHTML =
      '<div class="checkout-grid"><div class="checkout-main">' +

        '<div class="panel-box"><div class="pb-title"><span class="n">1</span>Your details</div>' +
        '<p class="pb-sub">Where should we send the proof and the finished order?</p>' +
        '<div class="form-grid">' +
          '<div class="field"><label>Full name</label><input class="input" id="cName" placeholder="Aishath Ali"></div>' +
          '<div class="field"><label>Phone</label><input class="input" id="cPhone" placeholder="+960 …" inputmode="tel"></div>' +
          '<div class="field full"><label>Email</label><input class="input" id="cEmail" type="email" placeholder="you@email.mv"></div>' +
          '<div class="field full"><label>Delivery address / island</label><input class="input" id="cAddr" placeholder="Building, street, Malé / island name"></div>' +
        '</div></div>' +

        '<div class="panel-box"><div class="pb-title"><span class="n">2</span>Upload your design</div>' +
        '<p class="pb-sub">Attach print-ready artwork — PNG, JPG, PDF, AI or PSD. We’ll send a proof before printing.</p>' +
        '<div class="dropzone" id="dropzone"><div class="dz-ic">' + I.upload + '</div>' +
          '<b>Drag &amp; drop your files here</b><span>or click to browse — up to 25MB each</span>' +
          '<input type="file" id="fileInput" multiple accept="image/*,.pdf,.ai,.psd,.eps" hidden></div>' +
          '<div class="dz-files" id="dzFiles"></div></div>' +

        '<div class="panel-box"><div class="pb-title"><span class="n">3</span>Payment method</div>' +
        '<p class="pb-sub">This is a demo — no real payment is processed.</p>' +
        '<div class="grid" style="gap:10px">' +
          '<label class="pay-opt" data-pay="transfer" data-active="true"><span class="radio"></span><span><b>Bank transfer (BML / MIB)</b><span>Account details sent with your invoice.</span></span></label>' +
          '<label class="pay-opt" data-pay="cod"><span class="radio"></span><span><b>Cash on delivery</b><span>Pay when your order arrives in Malé.</span></span></label>' +
        '</div></div>' +

      '</div>' +

      '<aside class="summary panel-box"><div class="pb-title">Order summary</div>' +
        '<div class="sum-items" id="sumItems"></div>' +
        '<div class="sum-row"><span>Subtotal</span><span id="sumSub"></span></div>' +
        '<div class="sum-row"><span>Delivery</span><span id="sumDel"></span></div>' +
        '<div class="sum-row grand"><span>Total</span><span id="sumTotal"></span></div>' +
        '<button class="btn btn-primary btn-block btn-lg" id="placeBtn" style="margin-top:18px">Place mock order ' + I.arrow + '</button>' +
        '<p class="muted" style="font-size:.78rem;text-align:center;margin-top:10px">By placing this demo order you agree it’s for preview only.</p>' +
      '</aside></div>';

    function drawSummary() {
      $("#sumItems").innerHTML = readCart().map(function (it) {
        return '<div class="sum-line"><img src="' + it.img + '" alt=""><div class="si"><b>' + it.name + '</b>' +
          '<span>' + it.spec + ' · ×' + it.qty + '</span></div><span class="sp">' + money(it.price * it.qty) + '</span></div>';
      }).join("");
      $("#sumSub").textContent = money(subtotal());
      $("#sumDel").innerHTML = delivery() === 0 ? '<span class="accent">Free</span>' : money(delivery());
      $("#sumTotal").innerHTML = '<span class="cur">' + BC.CURRENCY + '</span> ' + Number(total()).toLocaleString("en-US");
    }
    drawSummary();

    /* payment toggle */
    $all(".pay-opt").forEach(function (o) {
      o.onclick = function () { $all(".pay-opt").forEach(function (x) { x.setAttribute("data-active", x === o); }); };
    });

    /* dropzone */
    var dz = $("#dropzone"), input = $("#fileInput"), fileList = $("#dzFiles");
    function renderFiles() {
      fileList.innerHTML = uploaded.map(function (f, i) {
        var thumb = f.isImg ? '<img class="thumb" src="' + f.src + '" alt="">' : '<span class="thumb">' + I.file + '</span>';
        return '<div class="dz-file">' + thumb + '<div class="meta"><b>' + f.name + '</b><span>' + f.size + '</span></div>' +
          '<button class="x" data-fx="' + i + '" aria-label="Remove file">' + I.close + '</button></div>';
      }).join("");
      $all("[data-fx]", fileList).forEach(function (b) {
        b.onclick = function () { uploaded.splice(parseInt(b.getAttribute("data-fx"), 10), 1); renderFiles(); };
      });
    }
    function humanSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
    function handleFiles(files) {
      Array.prototype.forEach.call(files, function (file) {
        var rec = { name: file.name, size: humanSize(file.size), isImg: /^image\//.test(file.type), src: "" };
        if (rec.isImg) {
          var rd = new FileReader();
          rd.onload = function (e) { rec.src = e.target.result; renderFiles(); };
          rd.readAsDataURL(file);
        }
        uploaded.push(rec);
      });
      renderFiles();
    }
    dz.onclick = function () { input.click(); };
    input.onchange = function () { handleFiles(input.files); input.value = ""; };
    ["dragover", "dragenter"].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add("drag"); }); });
    ["dragleave", "drop"].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove("drag"); }); });
    dz.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files); });

    /* place order */
    $("#placeBtn").onclick = function () {
      var name = $("#cName").value.trim(), phone = $("#cPhone").value.trim();
      if (!name || !phone) { toast("Please add your name and phone number", true);
        if (!name) $("#cName").focus(); else $("#cPhone").focus(); return; }

      var pay = ($(".pay-opt[data-active='true']") || {}).getAttribute ? $(".pay-opt[data-active='true']").getAttribute("data-pay") : "transfer";
      var cart = readCart();
      var order = {
        id: "BC-" + (1000 + Math.floor(Math.random() * 9000)),
        date: new Date().toISOString(),
        status: "New",
        customer: { name: name, phone: phone, email: $("#cEmail").value.trim(), address: $("#cAddr").value.trim() },
        items: cart.map(function (it) { return { name: it.name, spec: it.spec, qty: it.qty, price: it.price, notes: it.notes || "" }; }),
        files: uploaded.map(function (f) { return f.name; }),
        payment: pay === "cod" ? "Cash on delivery" : "Bank transfer",
        subtotal: subtotal(), delivery: delivery(), total: total()
      };
      try {
        var all = JSON.parse(localStorage.getItem(ORDER_KEY)) || [];
        all.unshift(order);
        localStorage.setItem(ORDER_KEY, JSON.stringify(all));
      } catch (e) {}
      localStorage.removeItem(CART_KEY);
      updateCartCount();
      showOrderSuccess(order);
    };
  }

  function showOrderSuccess(order) {
    var dlg = $("#modalDialog");
    var itemsHtml = order.items.map(function (it) {
      return '<div style="display:flex;justify-content:space-between;gap:14px;padding:8px 0;text-align:left;border-bottom:1px solid var(--line)">' +
        '<div><b style="font-family:var(--font-d);font-weight:600;font-size:.9rem;display:block">' + it.name + '</b>' +
        '<span class="muted" style="font-size:.78rem">' + it.spec + ' · ×' + it.qty + '</span></div>' +
        '<span style="font-family:var(--font-d);font-weight:600;white-space:nowrap">' + money(it.price * it.qty) + '</span></div>';
    }).join("");
    dlg.innerHTML = '<div class="dialog narrow"><div class="pm-body" style="text-align:center;align-items:center">' +
      '<div style="width:72px;height:72px;border-radius:50%;background:rgba(199,242,78,.14);color:var(--accent);display:grid;place-items:center;margin:6px auto 2px">' +
        '<span style="width:38px;height:38px;display:grid;place-items:center">' + I.check + '</span></div>' +
      '<h3>Order placed 🎉</h3>' +
      '<p class="blurb">Thanks, ' + (order.customer.name.split(" ")[0] || "there") + '! Your reference is <b class="accent">' + order.id + '</b>. ' +
        'In a real store we’d email a proof within 24 hours.</p>' +
      '<div class="panel-box" style="width:100%;text-align:left;background:var(--bg-3)">' +
        '<div style="margin-bottom:6px">' + itemsHtml + '</div>' +
        '<div style="display:flex;justify-content:space-between;margin-top:12px;font-family:var(--font-d);font-weight:700;font-size:1.15rem"><span>Total</span><span>' + money(order.total) + '</span></div>' +
        (order.files.length ? '<p class="muted" style="font-size:.8rem;margin-top:10px">' + order.files.length + ' design file(s) attached.</p>' : '') +
      '</div>' +
      '<p class="muted" style="font-size:.8rem">This is a mockup — no payment was taken and nothing was shipped.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%">' +
        '<a class="btn btn-primary" href="admin.html">See it in the admin portal ' + I.arrow + '</a>' +
        '<a class="btn btn-ghost" href="shop.html">Back to shop</a></div>' +
      '</div></div>';
    BC.openModal();
    // re-wire close on the freshly-rendered dialog
    $all("[data-close]", $("#modalRoot")).forEach(function (b) { b.onclick = function () { BC.closeModal(); location.href = "index.html"; }; });
  }

  /* ============================================================
     reveal on scroll + misc
     ============================================================ */
  function wireReveal() {
    var els = $all("[data-reveal]");
    if (!("IntersectionObserver" in window) || !els.length) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    var page = document.body.getAttribute("data-page") || "";
    var head = $("#site-header"), foot = $("#site-footer");
    if (head) head.innerHTML = buildHeader(page);
    if (foot) foot.outerHTML = buildFooter();

    document.body.insertAdjacentHTML("beforeend", buildMobileMenu());
    buildShells();
    wireOverlays();
    updateCartCount();

    renderFeatured();
    renderShop();
    renderCheckout();
    wireReveal();

    var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
