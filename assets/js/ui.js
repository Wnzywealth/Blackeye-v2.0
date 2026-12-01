/* ==========================================================================
   NPN Dev — shared UI chrome: header, footer, cart drawer, toasts, cards
   ========================================================================== */
(function (global) {
  'use strict';
  var N = global.NPN;

  var ICON = {
    search: '<svg class="s-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:#0A0A0A;fill:none;stroke-width:2;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.4-3 8-7 9-4-1-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v4h-4"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    user2: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    card: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z"/><path d="M3 10h18"/></svg>',
    tag: '<svg viewBox="0 0 24 24"><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    image: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3z"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>'
  };

  var NAV = [
    { href: 'index.html', label: 'Home', page: 'home' },
    { href: 'shop.html', label: 'Shop', page: 'shop' },
    { href: 'shop.html?category=phones', label: 'Phones', page: 'phones' },
    { href: 'shop.html?category=laptops', label: 'Laptops', page: 'laptops' },
    { href: 'shop.html?category=accessories', label: 'Accessories', page: 'accessories' },
    { href: 'shop.html?deals=1', label: 'Deals', page: 'deals' },
    { href: 'tracking.html', label: 'Track order', page: 'tracking' }
  ];

  function stars(rating) {
    var out = '<span class="stars" role="img" aria-label="' + rating + ' out of 5 stars">';
    for (var i = 1; i <= 5; i++) {
      out += '<svg viewBox="0 0 24 24" class="' + (i <= Math.round(rating) ? 'on' : 'off') + '"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';
    }
    return out + '</span>';
  }

  function productCard(p) {
    var off = N.discountPercent(p);
    var st = N.stockState(p);
    var flags = '';
    if (off) flags += '<span class="badge badge--accent">-' + off + '%</span>';
    if (p.bestseller) flags += '<span class="badge badge--light" style="background:#fff">Best seller</span>';
    if (p.stock <= 0) flags += '<span class="badge badge--danger">Out of stock</span>';
    var fav = N.wishlistHas(p.id);
    return '' +
      '<article class="card reveal">' +
      '<a class="card-media" href="product.html?id=' + p.id + '" aria-label="View ' + N.escapeHtml(p.name) + '">' +
      '<img src="' + p.images[0] + '" alt="' + N.escapeHtml(p.name) + '" loading="lazy">' +
      '<span class="card-flags">' + flags + '</span>' +
      '</a>' +
      '<button class="card-fav" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="Save ' + N.escapeHtml(p.name) + ' to wishlist">' + ICON.heart + '</button>' +
      '<div class="card-body">' +
      '<span class="card-brand">' + N.escapeHtml(p.brand) + ' · ' + N.categoryName(p.category) + '</span>' +
      '<a class="card-title" href="product.html?id=' + p.id + '">' + N.escapeHtml(p.name) + '</a>' +
      '<div class="rating-line">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' (' + p.ratingCount + ')</span></div>' +
      '<div class="card-price"><span class="price-now">' + N.money(p.price) + '</span>' +
      (p.compareAt ? '<span class="price-was">' + N.money(p.compareAt) + '</span>' : '') + '</div>' +
      '<span class="small ' + (st.cls === 'out' ? 'muted' : 'muted') + '">' + st.label + '</span>' +
      '<div class="card-foot">' +
      '<button class="btn btn--sm" data-add="' + p.id + '"' + (p.stock <= 0 ? ' disabled' : '') + '>' + (p.stock <= 0 ? 'Sold out' : 'Add to cart') + '</button>' +
      '<a class="btn btn--ghost btn--sm" href="product.html?id=' + p.id + '" aria-label="View details">Details</a>' +
      '</div></div></article>';
  }

  function header() {
    var page = document.body.getAttribute('data-page') || '';
    var count = N.cartCount();
    var wcount = N.wishlist().length;
    var user = N.session();
    var navHtml = NAV.map(function (n) {
      var current = n.page === page ? ' aria-current="page"' : '';
      return '<a href="' + n.href + '"' + current + '>' + n.label + '</a>';
    }).join('');
    var s = N.settings();
    return '' +
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<div class="topbar"><div class="container">' +
      '<span>Free standard delivery on orders over <b>' + N.money(s.freeShippingOver) + '</b> · 30-day returns</span>' +
      '<span class="topbar-links">' +
      '<a href="tracking.html">Track your order</a>' +
      '<a href="contact.html">Help &amp; contact</a>' +
      '<a href="admin.html">Admin</a>' +
      '</span></div></div>' +
      '<header class="site-header"><div class="container header-main">' +
      '<a class="logo" href="index.html"><span class="logo-mark">NPN</span><span>NPN Dev<small>Phones &amp; laptops</small></span></a>' +
      '<nav class="main-nav" aria-label="Main navigation">' + navHtml + '</nav>' +
      '<form class="header-search" role="search" action="shop.html" method="get">' +
      '<label class="sr-only" for="site-search">Search products</label>' + ICON.search +
      '<input id="site-search" type="search" name="q" placeholder="Search phones, laptops, accessories…">' +
      '<button type="submit">Search</button></form>' +
      '<div class="header-tools">' +
      '<button class="icon-btn menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-panel" aria-label="Open menu">' + ICON.menu + '</button>' +
      '<a class="icon-btn" href="wishlist.html" aria-label="Wishlist">' + ICON.heart + '<span class="count" data-empty="' + (wcount === 0) + '">' + wcount + '</span></a>' +
      '<button class="icon-btn" id="cart-open" aria-label="Open cart">' + ICON.cart + '<span class="count" data-empty="' + (count === 0) + '">' + count + '</span></button>' +
      '<a class="icon-btn" href="' + (user ? 'profile.html' : 'login.html') + '" aria-label="' + (user ? 'Your account' : 'Log in') + '">' + ICON.user + '</a>' +
      '</div></div>' +
      '<div class="mobile-panel" id="mobile-panel"><div class="container">' +
      '<form class="m-search" role="search" action="shop.html" method="get">' +
      '<input class="input" type="search" name="q" placeholder="Search products…" aria-label="Search products">' +
      '<button class="btn" type="submit">Go</button></form>' +
      navHtml.replace(/<a /g, '<a style="display:block" ') +
      '<a href="admin.html">Admin area</a>' +
      '</div></div></header>';
  }

  function footer() {
    var s = N.settings();
    var year = new Date().getFullYear();
    return '' +
      '<div class="container"><div class="footer-grid">' +
      '<div>' +
      '<a class="logo" href="index.html"><span class="logo-mark">NPN</span><span>NPN Dev<small>Phones &amp; laptops</small></span></a>' +
      '<p style="margin-top:16px;max-width:34ch">Genuine phones, laptops and accessories with real warranty, next-day dispatch and support that answers.</p>' +
      '<form class="newsletter" data-newsletter><label class="sr-only" for="nl-email">Email address</label>' +
      '<input id="nl-email" type="email" required placeholder="Email for launch offers">' +
      '<button class="btn btn--accent btn--sm" type="submit">Subscribe</button></form>' +
      '</div>' +
      '<div><h4>Shop</h4>' +
      '<a href="shop.html?category=phones">Phones</a><a href="shop.html?category=laptops">Laptops</a>' +
      '<a href="shop.html?category=accessories">Accessories</a><a href="shop.html?deals=1">Today’s deals</a>' +
      '<a href="shop.html?sort=rating">Top rated</a></div>' +
      '<div><h4>Account</h4>' +
      '<a href="login.html">Log in</a><a href="signup.html">Create account</a>' +
      '<a href="orders.html">Order history</a><a href="tracking.html">Track an order</a>' +
      '<a href="wishlist.html">Wishlist</a><a href="addresses.html">Saved addresses</a></div>' +
      '<div><h4>Company</h4>' +
      '<a href="contact.html">Contact us</a><a href="privacy.html">Privacy policy</a>' +
      '<a href="terms.html">Terms &amp; conditions</a><a href="admin.html">Admin area</a>' +
      '<p class="small" style="margin-top:14px">' + N.escapeHtml(s.address) + '</p>' +
      '<p class="small">' + N.escapeHtml(s.supportEmail) + '<br>' + N.escapeHtml(s.supportPhone) + '</p></div>' +
      '</div>' +
      '<div class="foot-note"><span>© ' + year + ' NPN Dev. All rights reserved.</span>' +
      '<span class="pay-logos"><span>VISA</span><span>Mastercard</span><span>AMEX</span><span>Apple Pay</span><span>Google Pay</span><span>Secure 3-D Secure</span></span>' +
      '</div></div>';
  }

  function toast(message, kind) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      wrap.setAttribute('role', 'status');
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.innerHTML = (kind === 'ok' ? ICON.check : ICON.box) + '<span>' + message + '</span>';
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .4s, transform .4s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(function () { el.remove(); }, 420);
    }, 3400);
  }

  /* ------------------------------------------------------------- cart drawer */
  function drawer() {
    var el = document.getElementById('cart-drawer');
    if (el) return el;
    el = document.createElement('aside');
    el.id = 'cart-drawer';
    el.className = 'drawer';
    el.setAttribute('aria-label', 'Shopping cart');
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    var ov = document.createElement('div');
    ov.className = 'overlay';
    ov.id = 'drawer-overlay';
    document.body.appendChild(ov);
    ov.addEventListener('click', closeCart);
    return el;
  }

  function renderDrawer() {
    var el = drawer();
    var lines = N.cartDetailed();
    var sub = N.cartSubtotal();
    var s = N.settings();
    var body = lines.length ? lines.map(function (l) {
      return '<div class="drawer-line"><img src="' + l.product.images[0] + '" alt="">' +
        '<div><a href="product.html?id=' + l.id + '" style="font-weight:600;color:#0A0A0A">' + N.escapeHtml(l.product.name) + '</a>' +
        '<div class="small muted">' + N.escapeHtml(N.variantLabel(l.product, l.variants)) + '</div>' +
        '<div class="qty" style="margin-top:8px"><button data-dq="-1" data-key="' + l.key + '" aria-label="Decrease quantity">−</button>' +
        '<input value="' + l.qty + '" readonly aria-label="Quantity"><button data-dq="1" data-key="' + l.key + '" aria-label="Increase quantity">+</button></div></div>' +
        '<div style="text-align:right"><div style="font-weight:700;color:#0A0A0A">' + N.money(l.line) + '</div>' +
        '<button class="link-arrow" style="border:0;background:none;cursor:pointer;font-size:.8rem;color:#7A7A7A" data-dremove="' + l.key + '">Remove</button></div></div>';
    }).join('') : '<div class="empty" style="padding:34px 18px"><h3>Your cart is empty</h3><p class="small">Add a phone or laptop and it will show up here.</p><a class="btn btn--sm" href="shop.html">Browse the shop</a></div>';

    var toFree = s.freeShippingOver - sub;
    var progress = Math.min(100, Math.round((sub / s.freeShippingOver) * 100));

    el.innerHTML = '<div class="drawer-head"><h3 style="margin:0">Your cart (' + N.cartCount() + ')</h3>' +
      '<button class="x-btn" data-close-cart aria-label="Close cart">' + ICON.close + '</button></div>' +
      '<div class="drawer-body">' +
      (lines.length ? '<div class="small muted">' + (toFree > 0 ? 'Add ' + N.money(toFree) + ' for free standard delivery' : 'Free standard delivery unlocked') + '</div>' +
        '<div class="progress"><i style="width:' + progress + '%"></i></div>' : '') + body + '</div>' +
      (lines.length ? '<div class="drawer-foot"><div class="summary-row"><span>Subtotal</span><b>' + N.money(sub) + '</b></div>' +
        '<div class="summary-row small muted"><span>Shipping &amp; tax calculated at checkout</span></div>' +
        '<a class="btn btn--accent btn--block" href="checkout.html" style="margin-top:10px">Secure checkout</a>' +
        '<a class="btn btn--ghost btn--block" href="cart.html" style="margin-top:8px">View full cart</a></div>' : '');
  }

  function openCart() {
    renderDrawer();
    drawer().classList.add('open');
    document.getElementById('drawer-overlay').classList.add('open');
    document.body.classList.add('cart-open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    var el = document.getElementById('cart-drawer');
    if (el) el.classList.remove('open');
    var ov = document.getElementById('drawer-overlay');
    if (ov) ov.classList.remove('open');
    document.body.classList.remove('cart-open');
    document.body.style.overflow = '';
  }

  function refreshCounts() {
    var c = N.cartCount(), w = N.wishlist().length;
    var badge = document.querySelector('#cart-open .count');
    if (badge) { badge.textContent = c; badge.setAttribute('data-empty', c === 0); }
    var wb = document.querySelector('a[href="wishlist.html"] .count');
    if (wb) { wb.textContent = w; wb.setAttribute('data-empty', w === 0); }
  }

  function addToCart(id, variants, qty, opts) {
    var p = N.product(id);
    if (!p) return;
    if (p.stock <= 0) { toast('That item is out of stock.', 'err'); return; }
    N.cartAdd(id, variants, qty || 1);
    refreshCounts();
    renderDrawer();
    if (!opts || !opts.silent) {
      toast('<b>' + N.escapeHtml(p.name) + '</b> added to your cart.', 'ok');
      openCart();
    }
    document.dispatchEvent(new CustomEvent('npn:cart'));
  }

  function reveal() {
    /* cards cascade in: stagger every grid's children */
    document.querySelectorAll('.grid, .trust, .stat-inline').forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (c, i) {
        if (c.classList.contains('reveal')) c.style.transitionDelay = ((i % 4) * 80) + 'ms';
      });
    });
    var items = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (i) { i.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .08, rootMargin: '0px 0px -40px' });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ============================================================ motion layer
     Scroll progress bar, header that lifts once you start scrolling, gentle
     parallax on [data-parallax] images and a 3D tilt on product cards.
     Everything is skipped for visitors who ask for reduced motion.
     ======================================================================== */
  var MOTION_CSS = [
    'html{scroll-behavior:smooth}',
    '.scroll-progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:200;pointer-events:none;',
    'transform:scaleX(0);transform-origin:0 50%;background:linear-gradient(90deg,#FF5C39,#FFB08F,#FF5C39);',
    'box-shadow:0 0 18px rgba(255,92,57,.5)}',
    '.site-header{transition:box-shadow .35s ease}',
    '.site-header.condensed{box-shadow:0 20px 46px -26px rgba(10,10,10,.9)}',
    ':where(.btn--accent){position:relative;overflow:hidden;isolation:isolate}',
    ':where(.btn--accent)::after{content:"";position:absolute;inset:0;pointer-events:none;',
    'background:linear-gradient(105deg,transparent 32%,rgba(255,255,255,.42) 47%,transparent 62%);',
    'transform:translateX(-135%);transition:transform .85s cubic-bezier(.2,.7,.3,1)}',
    ':where(.btn--accent):hover::after{transform:translateX(135%)}',
    '.tilt-on{transition:transform .18s ease-out!important}',
    '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.scroll-progress{display:none}}'
  ].join('');

  function motionCss() {
    if (document.getElementById('npn-motion')) return;
    var s = document.createElement('style');
    s.id = 'npn-motion';
    s.textContent = MOTION_CSS;
    document.head.appendChild(s);
  }

  function scrollFx() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.querySelector('.scroll-progress')) {
      var bar = document.createElement('div');
      bar.className = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }
    var bar = document.querySelector('.scroll-progress');
    var header = document.querySelector('.site-header');
    var shots = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    var ticking = false;

    function frame() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var span = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / span)).toFixed(4) + ')';
      if (header) header.classList.toggle('condensed', y > 20);
      if (reduce) return;
      var vh = window.innerHeight;
      shots.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -240 || r.top > vh + 240) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || .06;
        var mid = r.top + r.height / 2 - vh / 2;
        el.style.transform = 'translate3d(0,' + (-mid * speed).toFixed(1) + 'px,0)';
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();

    if (reduce || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var tilted = null;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest ? e.target.closest('.card, .cat-tile') : null;
      if (tilted && tilted !== card) { tilted.classList.remove('tilt-on'); tilted.style.transform = ''; tilted = null; }
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5;
      var py = (e.clientY - r.top) / r.height - .5;
      tilted = card;
      card.classList.add('tilt-on');
      card.style.transform = 'perspective(900px) rotateY(' + (px * 6).toFixed(2) + 'deg) rotateX(' +
        (-py * 6).toFixed(2) + 'deg) translateY(-6px)';
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      if (!tilted) return;
      if (!tilted.contains(e.relatedTarget)) {
        tilted.classList.remove('tilt-on');
        tilted.style.transform = '';
        tilted = null;
      }
    });
    /* cards re-rendered after a filter lose their inline transform */
    document.addEventListener('npn:cart', function () {
      if (tilted) { tilted.classList.remove('tilt-on'); tilted.style.transform = ''; tilted = null; }
    });
  }

  /* premium black brand chrome: browser theme colour + favicon on every page */
  var FAVICON = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23000000'/%3E%3Ctext x='32' y='43' font-size='28' font-family='sans-serif' font-weight='bold' fill='%23FF5C39' text-anchor='middle'%3EN%3C/text%3E%3C/svg%3E";

  function brand() {
    var theme = document.querySelector('meta[name="theme-color"]');
    if (!theme) {
      theme = document.createElement('meta');
      theme.setAttribute('name', 'theme-color');
      document.head.appendChild(theme);
    }
    theme.setAttribute('content', '#000000');
    var icon = document.querySelector('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement('link');
      icon.setAttribute('rel', 'icon');
      document.head.appendChild(icon);
    }
    icon.setAttribute('href', FAVICON);
  }

  function mount() {
    brand();
    motionCss();
    var h = document.getElementById('site-header');
    if (h) h.innerHTML = header();
    var f = document.getElementById('site-footer');
    if (f) { f.className = 'site-footer'; f.innerHTML = footer(); }

    document.addEventListener('click', function (e) {
      var fav = e.target.closest('[data-fav]');
      if (fav) {
        e.preventDefault();
        var id = fav.getAttribute('data-fav');
        var on = N.wishlistToggle(id);
        fav.setAttribute('aria-pressed', on);
        refreshCounts();
        toast(on ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
        return;
      }
      var add = e.target.closest('[data-add]');
      if (add && !add.disabled) {
        e.preventDefault();
        var pid = add.getAttribute('data-add');
        var prod = N.product(pid);
        var first = {};
        if (prod && prod.variants) {
          Object.keys(prod.variants).forEach(function (g) { first[g] = prod.variants[g][0]; });
        }
        addToCart(pid, first, 1);
        return;
      }
      var open = e.target.closest('#cart-open');
      if (open) { e.preventDefault(); openCart(); return; }
      if (e.target.closest('[data-close-cart]') || e.target.closest('#drawer-overlay')) { closeCart(); return; }
      var dq = e.target.closest('[data-dq]');
      if (dq) {
        var key = dq.getAttribute('data-key');
        var items = N.cart();
        var it = items.filter(function (x) { return x.key === key; })[0];
        if (it) N.cartSetQty(key, it.qty + parseInt(dq.getAttribute('data-dq'), 10));
        refreshCounts(); renderDrawer();
        document.dispatchEvent(new CustomEvent('npn:cart'));
        return;
      }
      var dr = e.target.closest('[data-dremove]');
      if (dr) {
        N.cartRemove(dr.getAttribute('data-dremove'));
        refreshCounts(); renderDrawer();
        document.dispatchEvent(new CustomEvent('npn:cart'));
        return;
      }
      var toggle = e.target.closest('#menu-toggle');
      if (toggle) {
        var panel = document.getElementById('mobile-panel');
        var isOpen = panel.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
        return;
      }
      if (e.target.closest('.mobile-panel a')) {
        var p = document.getElementById('mobile-panel');
        if (p) p.classList.remove('open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeCart();
    });

    document.addEventListener('submit', function (e) {
      var form = e.target.closest('[data-newsletter]');
      if (form) {
        e.preventDefault();
        var email = form.querySelector('input[type="email"]');
        if (email && email.value) {
          var list = N.read('npn.newsletter', []);
          list.push({ email: email.value, at: new Date().toISOString() });
          N.write('npn.newsletter', list);
          toast('Thanks — you are on the launch list.', 'ok');
          form.reset();
        }
      }
    });

    refreshCounts();
    reveal();
    scrollFx();
    document.addEventListener('npn:cart', function () { refreshCounts(); });
  }

  global.NPNUI = {
    ICON: ICON, stars: stars, productCard: productCard, mount: mount,
    toast: toast, addToCart: addToCart, openCart: openCart, closeCart: closeCart,
    renderDrawer: renderDrawer, refreshCounts: refreshCounts, reveal: reveal
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(window);
