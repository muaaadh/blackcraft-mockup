/* ============================================================
   BLACK CRAFT — Admin portal (non-functional mock backend)
   Demo data + localStorage orders from the storefront checkout.
   ============================================================ */
(function () {
  "use strict";
  var BC = window.BC;
  var ORDER_KEY = "bc_orders";

  function money(n) { return "MVR " + Number(Math.round(n)).toLocaleString("en-US"); }
  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var I = {
    dash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
    orders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22" x2="12" y2="12"/></svg>',
    users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    cog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
    trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="14" y2="17"/></svg>',
    logo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>'
  };

  /* ---------- status map ---------- */
  var STATUSES = ["New", "In production", "Ready", "Delivered", "Cancelled"];
  var STCLASS = { "New": "st-new", "In production": "st-prod", "Ready": "st-ready", "Delivered": "st-done", "Cancelled": "st-cancel" };

  /* ---------- product image lookup ---------- */
  function imgFor(name) {
    var p = BC.PRODUCTS.find(function (x) { return x.name === name; });
    return p ? p.img : "assets/img/prod-foamboard.jpg";
  }

  /* ---------- seed data ---------- */
  var SEED_ORDERS = [
    { id:"BC-8842", seed:true, date:"2026-06-12T09:20:00Z", status:"New", payment:"Bank transfer", files:["launch-wall.pdf"],
      customer:{name:"Mariyam Shifa", phone:"+960 779-2210", email:"shifa@dhiraagu.mv", address:"Dhiraagu HQ, Malé"},
      items:[{name:"Event Backdrop / Media Wall", spec:"8 × 8 ft · Frame + spotlights", qty:1, price:2300}], total:2375 },
    { id:"BC-8839", seed:true, date:"2026-06-12T07:05:00Z", status:"In production", payment:"Bank transfer", files:["cards-front.ai","cards-back.ai"],
      customer:{name:"Ahmed Nazim", phone:"+960 991-0042", email:"nazim@saltcafe.mv", address:"Salt Café, Maafannu"},
      items:[{name:"Business Cards", spec:"Box of 500 · Soft-touch velvet", qty:2, price:480},{name:"Die-Cut Stickers", spec:"Pack of 250 · Waterproof vinyl", qty:1, price:580}], total:1615 },
    { id:"BC-8835", seed:true, date:"2026-06-11T14:40:00Z", status:"Ready", payment:"Cash on delivery", files:["standee-art.psd"],
      customer:{name:"Fathimath Leena", phone:"+960 730-8891", email:"leena@ooredoo.mv", address:"Ooredoo, Hulhumalé"},
      items:[{name:"Custom Foam Standee", spec:"Life-size · 6 ft · Weighted base", qty:1, price:1420}], total:1495 },
    { id:"BC-8829", seed:true, date:"2026-06-10T11:15:00Z", status:"Delivered", payment:"Bank transfer", files:["banner.jpg"],
      customer:{name:"Ibrahim Faseeh", phone:"+960 778-4519", email:"faseeh@sto.mv", address:"STO Trade Centre, Malé"},
      items:[{name:"Vinyl Banner", spec:"4 × 8 ft · Pole pockets", qty:3, price:740}], total:2295 },
    { id:"BC-8821", seed:true, date:"2026-06-09T16:30:00Z", status:"Delivered", payment:"Cash on delivery", files:["poster-a1.pdf"],
      customer:{name:"Aishath Rana", phone:"+960 795-7723", email:"rana@lilyhotels.mv", address:"Lily Hotels, Malé"},
      items:[{name:"Posters", spec:"A1 · 59 × 84 cm · Matte fine-art", qty:6, price:270},{name:"Flyers & Brochures", spec:"500 flyers · Tri-fold", qty:1, price:580}], total:2275 },
    { id:"BC-8814", seed:true, date:"2026-06-08T10:00:00Z", status:"Cancelled", payment:"Bank transfer", files:[],
      customer:{name:"Hassan Zayan", phone:"+960 762-1180", email:"zayan@gmail.com", address:"Henveiru, Malé"},
      items:[{name:"Custom Apparel Print", spec:"Hoodie · Screen print", qty:8, price:345}], total:2835 }
  ];

  var SEED_CUSTOMERS = [
    { name:"Mariyam Shifa", company:"Dhiraagu", email:"shifa@dhiraagu.mv", orders:14, spent:38400, island:"Malé" },
    { name:"Ahmed Nazim", company:"Salt Café", email:"nazim@saltcafe.mv", orders:23, spent:21850, island:"Malé" },
    { name:"Fathimath Leena", company:"Ooredoo", email:"leena@ooredoo.mv", orders:9, spent:17200, island:"Hulhumalé" },
    { name:"Ibrahim Faseeh", company:"STO", email:"faseeh@sto.mv", orders:6, spent:14600, island:"Malé" },
    { name:"Aishath Rana", company:"Lily Hotels", email:"rana@lilyhotels.mv", orders:11, spent:26900, island:"Malé" },
    { name:"Hassan Zayan", company:"Independent", email:"zayan@gmail.com", orders:2, spent:3100, island:"Henveiru" }
  ];

  /* ---------- orders store (real localStorage orders + seed) ---------- */
  var ORDERS = [];
  function loadOrders() {
    var local = [];
    try { local = JSON.parse(localStorage.getItem(ORDER_KEY)) || []; } catch (e) {}
    local.forEach(function (o) { o.seed = false; });
    ORDERS = local.concat(SEED_ORDERS);
  }
  function persistLocal() {
    var local = ORDERS.filter(function (o) { return !o.seed; }).map(function (o) {
      var c = Object.assign({}, o); delete c.seed; return c;
    });
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(local)); } catch (e) {}
  }
  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " +
      d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function customerName(o) { return (o.customer && o.customer.name) || "Guest"; }
  function initials(name) { return name.split(" ").slice(0, 2).map(function (s) { return s[0]; }).join("").toUpperCase(); }

  function toast(msg, warn) {
    var wrap = $("#toastWrap");
    var t = document.createElement("div");
    t.className = "toast" + (warn ? " warn" : "");
    t.innerHTML = '<span class="t-ic">' + (warn ? "!" : "✓") + '</span><span>' + msg + '</span>';
    wrap.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transition = "all .3s"; t.style.transform = "translateY(10px)"; }, 2200);
    setTimeout(function () { t.remove(); }, 2600);
  }

  /* ============================================================
     RENDERERS
     ============================================================ */
  function statusBadge(s) { return '<span class="badge-status ' + STCLASS[s] + '">' + s + '</span>'; }

  function statusSelect(o) {
    return '<select class="status-select ' + STCLASS[o.status] + '" data-status="' + o.id + '">' +
      STATUSES.map(function (s) { return '<option' + (s === o.status ? " selected" : "") + '>' + s + '</option>'; }).join("") +
      '</select>';
  }

  function metrics() {
    var revenue = ORDERS.filter(function (o) { return o.status !== "Cancelled"; }).reduce(function (n, o) { return n + (o.total || 0); }, 0);
    var pending = ORDERS.filter(function (o) { return o.status === "New" || o.status === "In production"; }).length;
    var names = {}; ORDERS.forEach(function (o) { names[customerName(o)] = 1; });
    SEED_CUSTOMERS.forEach(function (c) { names[c.name] = 1; });
    return { revenue: revenue, orders: ORDERS.length, pending: pending, customers: Object.keys(names).length };
  }

  function renderDashboard() {
    var m = metrics();
    var cards = [
      { ic: I.money, val: money(m.revenue), label: "Revenue (open orders)", delta: "+12.4%", up: true },
      { ic: I.orders, val: m.orders, label: "Total orders", delta: "+5", up: true },
      { ic: I.clock, val: m.pending, label: "Awaiting production", delta: "live", up: true },
      { ic: I.users, val: m.customers, label: "Customers", delta: "+3", up: true }
    ];
    $("#statGrid").innerHTML = cards.map(function (c) {
      return '<div class="acard"><div class="ac-top"><span class="ac-ic">' + c.ic + '</span>' +
        '<span class="ac-delta ' + (c.up ? "up" : "down") + '">' + c.delta + '</span></div>' +
        '<div class="ac-val">' + c.val + '</div><div class="ac-label">' + c.label + '</div></div>';
    }).join("");

    /* chart — last 7 months (static demo) */
    var chart = [
      { m: "Dec", h: 42 }, { m: "Jan", h: 55 }, { m: "Feb", h: 48 }, { m: "Mar", h: 67 },
      { m: "Apr", h: 73 }, { m: "May", h: 88 }, { m: "Jun", h: 96 }
    ];
    $("#chart").innerHTML = chart.map(function (b, i) {
      return '<div class="bar-col"><div class="bar' + (i === chart.length - 1 ? "" : " dim") + '" style="height:' + b.h + '%"></div><span>' + b.m + '</span></div>';
    }).join("");

    /* top products (static demo weights) */
    var top = [
      { id: "banner", pct: 92, sold: 148 }, { id: "cards", pct: 78, sold: 121 },
      { id: "stickers", pct: 64, sold: 98 }, { id: "standee", pct: 41, sold: 57 }
    ];
    $("#topProducts").innerHTML = top.map(function (t) {
      var p = BC.getProduct(t.id);
      return '<div class="mini-row"><img src="' + p.img + '" alt=""><div class="mr-info"><b>' + p.name + '</b>' +
        '<span>' + t.sold + ' sold this month</span><div class="mini-bar"><i style="width:' + t.pct + '%"></i></div></div></div>';
    }).join("");

    /* recent orders */
    $("#recentOrders").innerHTML = ordersTable(ORDERS.slice(0, 5), false);
    wireStatusSelects();
  }

  function ordersTable(list, withActions) {
    if (!list.length) return '<tr><td colspan="6" style="text-align:center;color:var(--faint);padding:40px">No orders yet.</td></tr>';
    return list.map(function (o) {
      var first = o.items[0] || { name: "—", spec: "" };
      var more = o.items.length > 1 ? ' <span class="sub">+' + (o.items.length - 1) + ' more</span>' : "";
      return '<tr>' +
        '<td><span class="oid">' + o.id + '</span><div class="sub">' + fmtDate(o.date) + '</div></td>' +
        '<td><div class="customer-chip"><span class="av">' + initials(customerName(o)) + '</span>' +
          '<div><b style="font-family:var(--font-d);font-weight:500">' + customerName(o) + '</b>' +
          '<div class="sub">' + (o.payment || "") + '</div></div></div></td>' +
        '<td><div class="cell-prod"><img src="' + imgFor(first.name) + '" alt=""><div><b>' + first.name + '</b>' + more + '<div class="sub">' + first.spec + '</div></div></div></td>' +
        '<td><b style="font-family:var(--font-d)">' + money(o.total) + '</b></td>' +
        '<td>' + statusSelect(o) + '</td>' +
        (withActions ? '<td><div class="row-actions"><button class="ibtn" data-view-order="' + o.id + '" title="View">' + I.eye + '</button>' +
          '<button class="ibtn danger" data-del-order="' + o.id + '" title="Cancel">' + I.trash + '</button></div></td>' : "") +
        '</tr>';
    }).join("");
  }

  var orderFilter = "All";
  function renderOrders() {
    $("#orderTabs").innerHTML = ["All"].concat(STATUSES).map(function (s) {
      return '<button class="tab-btn' + (s === orderFilter ? " active" : "") + '" data-otab="' + s + '">' + s + '</button>';
    }).join("");
    drawOrders();
    $all("[data-otab]", $("#orderTabs")).forEach(function (b) {
      b.onclick = function () { orderFilter = b.getAttribute("data-otab"); renderOrders(); };
    });
  }
  function drawOrders() {
    var q = ($("#orderSearch") && $("#orderSearch").value || "").toLowerCase().trim();
    var list = ORDERS.filter(function (o) {
      var okStatus = orderFilter === "All" || o.status === orderFilter;
      var okQ = !q || o.id.toLowerCase().indexOf(q) > -1 || customerName(o).toLowerCase().indexOf(q) > -1;
      return okStatus && okQ;
    });
    $("#ordersBody").innerHTML = ordersTable(list, true);
    $("#ordersCount").textContent = list.length + " order" + (list.length === 1 ? "" : "s");
    wireStatusSelects();
    $all("[data-del-order]").forEach(function (b) {
      b.onclick = function () {
        var o = ORDERS.find(function (x) { return x.id === b.getAttribute("data-del-order"); });
        if (o) { o.status = "Cancelled"; if (!o.seed) persistLocal(); toast("Order " + o.id + " cancelled"); renderOrders(); }
      };
    });
    $all("[data-view-order]").forEach(function (b) {
      b.onclick = function () { openOrder(b.getAttribute("data-view-order")); };
    });
  }

  function wireStatusSelects() {
    $all("[data-status]").forEach(function (sel) {
      sel.onchange = function () {
        var o = ORDERS.find(function (x) { return x.id === sel.getAttribute("data-status"); });
        if (!o) return;
        o.status = sel.value;
        sel.className = "status-select " + STCLASS[o.status];
        if (!o.seed) persistLocal();
        toast("Order " + o.id + " → " + o.status);
        if ($("#view-dashboard").classList.contains("active")) renderDashboard();
        // refresh counts on side badge
        var b = $("#ordersBadge"); if (b) b.textContent = ORDERS.filter(function (x) { return x.status === "New" || x.status === "In production"; }).length;
      };
    });
  }

  function openOrder(id) {
    var o = ORDERS.find(function (x) { return x.id === id; });
    if (!o) return;
    var items = o.items.map(function (it) {
      return '<div class="mini-row" style="padding:8px 0"><img src="' + imgFor(it.name) + '" alt=""><div class="mr-info"><b>' + it.name + '</b><span>' + it.spec + ' · ×' + it.qty + '</span></div><span class="mr-val">' + money(it.price * it.qty) + '</span></div>';
    }).join("");
    var files = o.files && o.files.length ? o.files.map(function (f) { return '<span class="tag neutral" style="margin:2px 4px 2px 0">' + f + '</span>'; }).join("") : '<span class="sub">No files attached</span>';
    $("#modalDialog").innerHTML = '<div class="dialog narrow"><button class="modal-close" data-close>✕</button><div class="pm-body">' +
      '<span class="cat" style="color:var(--accent);font-family:var(--font-d);font-size:.75rem;letter-spacing:.1em;text-transform:uppercase">Order ' + o.id + '</span>' +
      '<h3 style="font-size:1.4rem">' + customerName(o) + '</h3>' +
      '<p class="blurb">' + (o.customer.email || "") + ' · ' + (o.customer.phone || "") + '<br>' + (o.customer.address || "") + '</p>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + statusBadge(o.status) + '<span class="sub">' + fmtDate(o.date) + ' · ' + o.payment + '</span></div>' +
      '<div class="panel-box" style="background:var(--bg-3)">' + items +
        '<div class="sum-row grand" style="margin-top:10px"><span>Total</span><span>' + money(o.total) + '</span></div></div>' +
      '<div><b style="font-family:var(--font-d);font-size:.85rem">Design files</b><div style="margin-top:8px">' + files + '</div></div>' +
      '</div></div>';
    openModal();
  }

  function renderProducts() {
    $("#productsBody").innerHTML = BC.PRODUCTS.map(function (p) {
      var prices = p.options.map(function (o) { return o.price; });
      var min = Math.min.apply(null, prices), max = Math.max.apply(null, prices);
      return '<tr>' +
        '<td><div class="cell-prod"><img src="' + p.img + '" alt=""><div><b>' + p.name + '</b><div class="sub">' + p.options.length + ' size options</div></div></div></td>' +
        '<td><span class="tag neutral">' + BC.CAT_LABEL[p.cat] + '</span></td>' +
        '<td><b style="font-family:var(--font-d)">' + money(min) + '</b> <span class="sub">– ' + money(max) + '</span></td>' +
        '<td><span class="badge-status st-new">Active</span></td>' +
        '<td><div class="row-actions"><button class="ibtn" data-edit="' + p.id + '" title="Edit">' + I.edit + '</button>' +
          '<button class="ibtn danger" data-delp="' + p.id + '" title="Delete">' + I.trash + '</button></div></td>' +
        '</tr>';
    }).join("");
    $("#productsCount").textContent = BC.PRODUCTS.length + " products";
    $all("[data-edit]").forEach(function (b) { b.onclick = function () { toast("Editing is disabled in this mockup", true); }; });
    $all("[data-delp]").forEach(function (b) { b.onclick = function () { toast("Delete is disabled in this mockup", true); }; });
  }

  function renderCustomers() {
    $("#customersBody").innerHTML = SEED_CUSTOMERS.slice().sort(function (a, b) { return b.spent - a.spent; }).map(function (c) {
      return '<tr><td><div class="customer-chip"><span class="av">' + initials(c.name) + '</span><div><b style="font-family:var(--font-d);font-weight:500">' + c.name + '</b><div class="sub">' + c.email + '</div></div></div></td>' +
        '<td>' + c.company + '</td><td>' + c.island + '</td><td><b style="font-family:var(--font-d)">' + c.orders + '</b></td>' +
        '<td><b style="font-family:var(--font-d)">' + money(c.spent) + '</b></td></tr>';
    }).join("");
    $("#customersCount").textContent = SEED_CUSTOMERS.length + " customers";
  }

  /* ============================================================
     NAVIGATION + SHELL
     ============================================================ */
  var VIEWS = [
    { id: "dashboard", label: "Dashboard", ic: I.dash },
    { id: "orders", label: "Orders", ic: I.orders, badge: true },
    { id: "products", label: "Products", ic: I.box },
    { id: "customers", label: "Customers", ic: I.users },
    { id: "settings", label: "Settings", ic: I.cog }
  ];
  var TITLES = {
    dashboard: ["Dashboard", "Welcome back, here's today's snapshot"],
    orders: ["Orders", "Track and update every order"],
    products: ["Products", "Your storefront catalogue"],
    customers: ["Customers", "Brands and people you craft for"],
    settings: ["Settings", "Store profile and preferences"]
  };

  function go(view) {
    $all(".side-link").forEach(function (l) { l.classList.toggle("active", l.getAttribute("data-go") === view); });
    $all(".view").forEach(function (v) { v.classList.toggle("active", v.id === "view-" + view); });
    $("#topTitle").textContent = TITLES[view][0];
    $("#topSub").textContent = TITLES[view][1];
    $("#adminApp").removeAttribute("data-side");
    if (view === "dashboard") renderDashboard();
    if (view === "orders") renderOrders();
    if (view === "products") renderProducts();
    if (view === "customers") renderCustomers();
  }

  function buildSidebar() {
    var pendBadge = ORDERS.filter(function (o) { return o.status === "New" || o.status === "In production"; }).length;
    $("#sideNav").innerHTML = VIEWS.map(function (v) {
      return '<a class="side-link" data-go="' + v.id + '">' + v.ic + '<span>' + v.label + '</span>' +
        (v.badge ? '<span class="badge" id="ordersBadge">' + pendBadge + '</span>' : "") + '</a>';
    }).join("");
    $all(".side-link").forEach(function (l) { l.onclick = function () { go(l.getAttribute("data-go")); }; });
  }

  function openModal() { $("#modalRoot").setAttribute("data-open", "true"); document.body.style.overflow = "hidden"; }
  function closeModal() { $("#modalRoot").setAttribute("data-open", "false"); document.body.style.overflow = ""; }

  /* ============================================================
     LOGIN
     ============================================================ */
  function initLogin() {
    var overlay = $("#adminLogin");
    if (sessionStorage.getItem("bc_admin") === "1") overlay.setAttribute("data-hidden", "true");
    $("#loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      sessionStorage.setItem("bc_admin", "1");
      overlay.setAttribute("data-hidden", "true");
      toast("Signed in to demo portal");
    });
    $("#logoutBtn").addEventListener("click", function () {
      sessionStorage.removeItem("bc_admin");
      overlay.removeAttribute("data-hidden");
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    loadOrders();
    buildSidebar();
    initLogin();

    // top + mobile sidebar
    $("#sideToggle").onclick = function () { $("#adminApp").setAttribute("data-side", "open"); };
    $("#adminScrim").onclick = function () { $("#adminApp").removeAttribute("data-side"); };

    // modal close
    $all("[data-close]", $("#modalRoot")).forEach(function (b) { b.onclick = closeModal; });
    $("#modalRoot").addEventListener("click", function (e) { if (e.target.classList.contains("scrim")) closeModal(); });
    document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });

    // order search
    $("#orderSearch").addEventListener("input", drawOrders);

    // settings interactions
    $all(".toggle").forEach(function (t) { t.onclick = function () { t.setAttribute("data-on", t.getAttribute("data-on") === "true" ? "false" : "true"); }; });
    var sf = $("#settingsForm"); if (sf) sf.addEventListener("submit", function (e) { e.preventDefault(); toast("Settings saved (demo)"); });

    go("dashboard");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
