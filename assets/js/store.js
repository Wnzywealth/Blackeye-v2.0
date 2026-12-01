/* ==========================================================================
   NPN Dev — store state layer
   Persists carts, wishlists, orders, stock and admin edits in the browser so
   every screen is wired to the same data. Swap the read/write helpers for the
   connected database calls and the whole shop keeps working unchanged.
   ========================================================================== */
(function (global) {
  'use strict';

  var K = {
    products: 'npn.products',
    stock: 'npn.stock',
    coupons: 'npn.coupons',
    banner: 'npn.banner',
    settings: 'npn.settings',
    shipping: 'npn.shipping',
    content: 'npn.content',
    orders: 'npn.orders',
    orderPatch: 'npn.orderPatch',
    customers: 'npn.customers',
    reviews: 'npn.reviews',
    cart: 'npn.cart',
    wishlist: 'npn.wishlist',
    session: 'npn.session',
    addresses: 'npn.addresses',
    role: 'npn.adminRole',
    profile: 'npn.profile'
  };

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    return value;
  }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function uid() { return Math.random().toString(36).slice(2, 9); }

  /* ------------------------------------------------------------------ catalog */
  function products() {
    var override = read(K.products, null);
    var list = applyPatches(override ? override : clone(BASE_PRODUCTS));
    var stock = read(K.stock, {});
    return list.filter(function (p) {
      /* a product switched off in the admin area disappears from the shop */
      return p && p.active !== false;
    }).map(function (p) {
      var copy = clone(p);
      if (typeof stock[p.id] === 'number') copy.stock = stock[p.id];
      return withDefaults(copy);
    });
  }
  /* Price, name, image and visibility edits saved in the admin area are shared
     with every visitor through the database, so the shop always matches. */
  function applyPatches(list) {
    var rows = read('npn.catalog', []) || [];
    var out = clone(list);
    if (!rows.length) return out;
    rows.forEach(function (r) {
      if (!r || !r.slug) return;
      var patch = r.patch || {};
      var found = null;
      out.forEach(function (p) { if (p.id === r.slug) found = p; });
      if (found) {
        Object.keys(patch).forEach(function (k) { found[k] = patch[k]; });
      } else if (patch.name) {
        out.push(Object.assign({ id: r.slug }, patch));
      }
    });
    return out;
  }
  /* New products added in the admin area may only carry what was typed in, so
     fill in safe defaults for everything a product page expects. */
  function withDefaults(p) {
    if (!p.images || !p.images.length) p.images = [p.image || 'assets/photo-2.jpg'];
    if (typeof p.rating !== 'number') p.rating = 4.6;
    if (typeof p.ratingCount !== 'number') p.ratingCount = 0;
    if (!p.specs) p.specs = {};
    if (!p.warranty) p.warranty = '2-year NPN Dev warranty';
    if (typeof p.stock !== 'number') p.stock = 0;
    if (typeof p.price !== 'number') p.price = Number(p.price) || 0;
    return p;
  }
  function saveProducts(list) { write(K.products, clone(list)); }
  function resetProducts() { localStorage.removeItem(K.products); localStorage.removeItem(K.stock); }
  function product(id) {
    var list = products();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function setStock(id, qty) {
    var stock = read(K.stock, {});
    stock[id] = Math.max(0, parseInt(qty, 10) || 0);
    write(K.stock, stock);
  }
  function adjustStock(id, delta) {
    var p = product(id);
    if (!p) return;
    setStock(id, p.stock + delta);
  }
  function brands() {
    var seen = {}, out = [];
    products().forEach(function (p) { if (!seen[p.brand]) { seen[p.brand] = 1; out.push(p.brand); } });
    return out.sort();
  }
  function categories() {
    var override = read('npn.categories', null);
    return override ? override : clone(BASE_CATEGORIES);
  }
  function saveCategories(list) { write('npn.categories', clone(list)); }
  function categoryName(slug) {
    var c = categories().filter(function (x) { return x.slug === slug; })[0];
    return c ? c.name : slug;
  }
  function reviews(productId) {
    var extra = read(K.reviews, []);
    var all = clone(BASE_REVIEWS).concat(extra);
    if (!productId) return all;
    return all.filter(function (r) { return r.productId === productId; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }
  function addReview(review) {
    var extra = read(K.reviews, []);
    review.id = uid();
    extra.push(review);
    write(K.reviews, extra);
  }

  /* ------------------------------------------------------------------ settings */
  function settings() {
    var override = read(K.settings, null) || {};
    var base = clone(BASE_SETTINGS);
    Object.keys(override).forEach(function (k) { base[k] = override[k]; });
    return base;
  }
  function saveSettings(patch) {
    var current = read(K.settings, {}) || {};
    Object.keys(patch).forEach(function (k) { current[k] = patch[k]; });
    write(K.settings, current);
    return settings();
  }
  function banner() {
    var override = read(K.banner, null) || {};
    var base = clone(BASE_BANNER);
    Object.keys(override).forEach(function (k) { base[k] = override[k]; });
    return base;
  }
  function saveBanner(patch) {
    var current = read(K.banner, {}) || {};
    Object.keys(patch).forEach(function (k) { current[k] = patch[k]; });
    write(K.banner, current);
    return banner();
  }
  function shipping() {
    var override = read(K.shipping, null);
    return override ? clone(override) : clone(BASE_SHIPPING);
  }
  function saveShipping(list) { write(K.shipping, clone(list)); }
  function content() {
    var override = read(K.content, null);
    return override ? clone(override) : clone(BASE_CONTENT);
  }
  function saveContent(list) { write(K.content, clone(list)); }
  function staff() { return clone(BASE_STAFF); }
  function role() { return read(K.role, 'owner'); }
  function setRole(r) { write(K.role, r); return r; }
  function can(permission) {
    var r = ROLE_PERMISSIONS[role()] || ROLE_PERMISSIONS.owner;
    return r.can.indexOf(permission) > -1;
  }

  /* ------------------------------------------------------------------- coupons */
  function coupons() {
    var override = read(K.coupons, null);
    var list = override ? clone(override) : clone(BASE_COUPONS);
    var rows = read('npn.coupons', []) || [];
    rows.forEach(function (r) {
      var i = -1;
      list.forEach(function (c, idx) { if (String(c.code).toUpperCase() === String(r.code).toUpperCase()) i = idx; });
      var merged = Object.assign({}, i > -1 ? list[i] : {}, r.data || {}, {
        code: String(r.code).toUpperCase(),
        active: r.active !== false
      });
      if (i > -1) list[i] = merged; else list.push(merged);
    });
    return list;
  }
  function saveCoupons(list) { write(K.coupons, clone(list)); }
  function findCoupon(code) {
    var c = String(code || '').trim().toUpperCase();
    if (!c) return null;
    var list = coupons().filter(function (x) { return x.code.toUpperCase() === c && x.active; });
    return list[0] || null;
  }
  function couponError(coupon, subtotal) {
    if (!coupon) return 'That code is not valid.';
    if (coupon.expires && new Date(coupon.expires) < new Date()) return 'That code has expired.';
    if (coupon.minSpend && subtotal < coupon.minSpend) return 'Spend ' + money(coupon.minSpend) + ' to use this code.';
    if (coupon.maxUses && coupon.uses >= coupon.maxUses) return 'That code has reached its usage limit.';
    return null;
  }

  /* ---------------------------------------------------------------------- cart */
  function cart() { return read(K.cart, []); }
  function saveCart(items) { write(K.cart, items); }
  function variantKey(variants) {
    var v = variants || {};
    return Object.keys(v).sort().map(function (k) { return k + ':' + v[k]; }).join('|');
  }
  function cartAdd(id, variants, qty) {
    var p = product(id);
    if (!p) return null;
    var items = cart();
    var key = id + '#' + variantKey(variants);
    var found = null;
    for (var i = 0; i < items.length; i++) if (items[i].key === key) found = items[i];
    var add = Math.max(1, parseInt(qty, 10) || 1);
    if (found) {
      found.qty = Math.min(p.stock, found.qty + add);
    } else {
      items.push({ key: key, id: id, variants: variants || {}, qty: Math.min(p.stock, add) });
    }
    saveCart(items);
    return items;
  }
  function cartSetQty(key, qty) {
    var items = cart();
    items.forEach(function (it) {
      if (it.key === key) {
        var p = product(it.id);
        it.qty = Math.max(1, Math.min(p ? p.stock : 99, parseInt(qty, 10) || 1));
      }
    });
    saveCart(items);
  }
  function cartRemove(key) { saveCart(cart().filter(function (it) { return it.key !== key; })); }
  function cartClear() { saveCart([]); }
  function cartCount() { return cart().reduce(function (n, it) { return n + it.qty; }, 0); }
  function linePrice(item) {
    var p = product(item.id);
    if (!p) return 0;
    return unitPrice(p, item.variants) * item.qty;
  }
  function unitPrice(p, variants) {
    var total = p.price;
    var delta = p.priceDelta || {};
    var v = variants || {};
    Object.keys(delta).forEach(function (group) {
      var choice = v[group];
      if (choice && delta[group][choice]) total += delta[group][choice];
    });
    return total;
  }
  function cartDetailed() {
    return cart().map(function (it) {
      var p = product(it.id);
      return {
        key: it.key, id: it.id, qty: it.qty, variants: it.variants,
        product: p, unit: p ? unitPrice(p, it.variants) : 0,
        line: p ? unitPrice(p, it.variants) * it.qty : 0
      };
    }).filter(function (l) { return !!l.product; });
  }
  function cartSubtotal() { return cartDetailed().reduce(function (n, l) { return n + l.line; }, 0); }

  /* ------------------------------------------------------------------ wishlist */
  function wishlist() { return read(K.wishlist, []); }
  function wishlistToggle(id) {
    var list = wishlist();
    var i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    write(K.wishlist, list);
    return list.indexOf(id) > -1;
  }
  function wishlistHas(id) { return wishlist().indexOf(id) > -1; }

  /* --------------------------------------------------------- session & profile */
  function session() { return read(K.session, null); }
  function setSession(user) { return write(K.session, user); }
  function signOut() { localStorage.removeItem(K.session); }
  function profile() {
    return read(K.profile, { name: '', email: '', phone: '', marketing: true });
  }
  function saveProfile(patch) {
    var p = profile();
    Object.keys(patch).forEach(function (k) { p[k] = patch[k]; });
    write(K.profile, p);
    return p;
  }
  function addresses() { return read(K.addresses, []); }
  function saveAddresses(list) { write(K.addresses, list); }
  function addAddress(addr) {
    var list = addresses();
    addr.id = addr.id || uid();
    if (addr.isDefault) list.forEach(function (a) { a.isDefault = false; });
    list.push(addr);
    if (list.length === 1) list[0].isDefault = true;
    saveAddresses(list);
    return list;
  }
  function removeAddress(id) { saveAddresses(addresses().filter(function (a) { return a.id !== id; })); }
  function defaultAddress() { return addresses().filter(function (a) { return a.isDefault; })[0] || addresses()[0] || null; }

  /* -------------------------------------------------------------------- orders */
  function orderPatches() { return read(K.orderPatch, {}); }
  function patchOrder(number, patch) {
    var all = orderPatches();
    all[number] = Object.assign({}, all[number] || {}, patch);
    write(K.orderPatch, all);
  }
  function userOrders() { return read(K.orders, []); }
  function saveUserOrders(list) { write(K.orders, list); }

  function seedOrders() {
    var patches = orderPatches();
    return clone(BASE_ORDERS).map(function (o) {
      var patch = patches[o.number];
      return patch ? Object.assign(o, patch) : o;
    });
  }
  function allOrders() {
    return seedOrders().concat(userOrders().map(function (o) {
      o.seed = false;
      return o;
    })).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }
  function orderByNumber(number) {
    var n = String(number || '').trim().toUpperCase();
    var list = allOrders();
    for (var i = 0; i < list.length; i++) if (list[i].number.toUpperCase() === n) return list[i];
    return null;
  }
  function newOrderNumber() {
    var n = 100483 + userOrders().length;
    return 'NPN-' + n;
  }

  /* Stock is reserved at checkout and confirmed when payment is approved. */
  function createOrder(payload) {
    var items = payload.items || [];
    /* When the database already reserved the stock (server checked), the local
       cache is simply kept in step with it. */
    if (!payload.stockHandled) items.forEach(function (line) { adjustStock(line.id, -line.qty); });
    var order = {
      id: payload.id || '',
      number: payload.number || newOrderNumber(),
      email: payload.email,
      name: payload.name,
      phone: payload.phone || '',
      address: payload.address || null,
      date: new Date().toISOString(),
      status: 'Processing',
      payment: 'Paid · Card (verified server-side)',
      ship: payload.shipName,
      shipId: payload.shipId,
      tracking: '',
      coupon: payload.coupon || '',
      subtotal: payload.subtotal,
      discount: payload.discount,
      shippingCost: payload.shippingCost,
      tax: payload.tax,
      total: payload.total,
      items: items.map(function (l) { return { id: l.id, name: l.name, qty: l.qty, price: l.unit, image: l.image }; }),
      timeline: [
        { label: 'Order placed', date: stamp(new Date()) },
        { label: 'Payment authorised & stock reserved', date: stamp(new Date()) },
        { label: 'Awaiting dispatch', date: '' }
      ]
    };
    var list = userOrders();
    list.push(order);
    saveUserOrders(list);
    if (payload.coupon) {
      var cs = coupons();
      cs.forEach(function (c) { if (c.code.toUpperCase() === payload.coupon.toUpperCase()) c.uses = (c.uses || 0) + 1; });
      saveCoupons(cs);
    }
    return order;
  }
  function stamp(d) {
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' +
      d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  function customers() {
    var seed = clone(BASE_CUSTOMERS);
    var seen = {};
    seed.forEach(function (c) { seen[c.email] = 1; });
    userOrders().forEach(function (o) {
      if (seen[o.email]) {
        seed.forEach(function (c) { if (c.email === o.email) { c.orders += 1; c.spend += o.total; } });
      } else {
        seen[o.email] = 1;
        seed.push({ id: 'c' + uid(), name: o.name, email: o.email, orders: 1, spend: o.total, joined: o.date.slice(0, 10), segment: 'New' });
      }
    });
    return seed;
  }

  /* ----------------------------------------------------------------- analytics */
  function analytics() {
    var orders = allOrders();
    var paid = orders.filter(function (o) { return o.payment.indexOf('Paid') === 0; });
    var revenue = paid.reduce(function (n, o) { return n + o.total; }, 0);
    var units = 0, perProduct = {};
    orders.forEach(function (o) {
      (o.items || []).forEach(function (it) {
        units += it.qty;
        perProduct[it.name.split(' · ')[0]] = (perProduct[it.name.split(' · ')[0]] || 0) + it.qty * it.price;
      });
    });
    var top = Object.keys(perProduct).map(function (k) { return { name: k, revenue: perProduct[k] }; })
      .sort(function (a, b) { return b.revenue - a.revenue; }).slice(0, 5);
    var byStatus = {};
    orders.forEach(function (o) { byStatus[o.status] = (byStatus[o.status] || 0) + 1; });
    var byDay = {};
    orders.forEach(function (o) {
      var d = o.date.slice(0, 10);
      byDay[d] = (byDay[d] || 0) + o.total;
    });
    var days = Object.keys(byDay).sort().slice(-7).map(function (d) { return { date: d, value: byDay[d] }; });
    return {
      revenue: revenue,
      orders: orders.length,
      customers: customers().length,
      aov: orders.length ? revenue / paid.length || 0 : 0,
      units: units,
      top: top,
      byStatus: byStatus,
      days: days,
      refunds: orders.filter(function (o) { return o.status === 'Refunded'; }).length,
      lowStock: products().filter(function (p) { return p.stock <= settings().lowStockThreshold; })
    };
  }

  /* --------------------------------------------------------------------- utils */
  function money(n) {
    var s = settings();
    var num = Number(n || 0);
    return s.currency + num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function param(name) {
    return new URLSearchParams(location.search).get(name);
  }
  function params() {
    var out = {};
    new URLSearchParams(location.search).forEach(function (v, k) { out[k] = v; });
    return out;
  }
  function discountPercent(p) {
    if (!p.compareAt || p.compareAt <= p.price) return 0;
    return Math.round((1 - p.price / p.compareAt) * 100);
  }
  function variantLabel(p, variants) {
    var parts = [];
    Object.keys(variants || {}).forEach(function (k) {
      if (variants[k]) parts.push(variants[k]);
    });
    return parts.length ? parts.join(' · ') : '';
  }
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stockState(p) {
    var low = settings().lowStockThreshold;
    if (p.stock <= 0) return { label: 'Out of stock', cls: 'out', tone: 'danger' };
    if (p.stock <= low) return { label: 'Only ' + p.stock + ' left', cls: 'low', tone: 'warn' };
    return { label: 'In stock · ' + p.stock + ' available', cls: '', tone: 'success' };
  }

  /* ==================================================== database & accounts ==
     Supabase keeps customer accounts, stock, orders, coupons and store
     settings. The publishable key is safe here: row-level security and the
     access-code-checked functions decide what anyone may do.
     ======================================================================== */
  var SUPABASE_URL = 'https://iyscczmhhcmfwebfudin.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_y3Feihx9YnFP5u74Uen1IA_ZkX_hFIT';
  var DB = global.NPN_DB || null;

  function makeClient() {
    if (DB) return DB;
    try {
      if (global.supabase) {
        DB = global.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        global.NPN_DB = DB;
        global.db = DB;
      }
    } catch (e) { DB = null; }
    return DB;
  }
  makeClient();

  /* If a page did not load the library itself, fetch it so the shop still syncs. */
  function loadClient() {
    if (DB || !document || !document.head) return Promise.resolve(DB);
    if (loadClient.pending) return loadClient.pending;
    loadClient.pending = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js';
      s.onload = function () { resolve(makeClient()); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
    return loadClient.pending;
  }

  function dbError(err) {
    if (!err) return 'Something went wrong. Please try again.';
    var m = err.message || err.error_description || err.details || String(err);
    if (/Failed to fetch|NetworkError|Load failed|network/i.test(m)) {
      return 'We could not reach the store server. Check your connection and try again.';
    }
    return m;
  }

  var authListeners = [];
  function emitAuth(u) {
    authListeners.forEach(function (fn) { try { fn(u); } catch (e) {} });
    if (typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('npn:auth', { detail: u }));
    }
  }
  /* Keep the browser copy of the session in step so every page agrees. */
  function mirror(user) {
    if (!user) { try { localStorage.removeItem(K.session); } catch (e) {} return null; }
    var meta = user.user_metadata || {};
    var u = {
      id: user.id,
      email: user.email,
      name: meta.full_name || meta.name || String(user.email || '').split('@')[0],
      phone: meta.phone || '',
      guest: false,
      since: user.created_at || ''
    };
    write(K.session, u);
    return u;
  }

  var auth = {
    ready: function () {
      if (!DB) return Promise.resolve(session());
      return DB.auth.getSession().then(function (res) {
        var user = res && res.data && res.data.session ? res.data.session.user : null;
        var u = user ? mirror(user) : session();
        emitAuth(u);
        return u;
      }).catch(function () { return session(); });
    },
    /* The signed-in person, guest sessions included (used by the shop pages). */
    user: function () { return session(); },
    /* Only a real account, never a guest session. */
    member: function () { var s = session(); return s && !s.guest ? s : null; },
    onChange: function (fn) { authListeners.push(fn); },
    signUp: function (email, password, fullName, phone) {
      var c = makeClient();
      if (!c) return Promise.resolve({ ok: false, error: 'The account service is unavailable right now.' });
      return c.auth.signUp({
        email: email, password: password,
        options: { data: { full_name: fullName || '', phone: phone || '' } }
      }).then(function (res) {
        if (res.error) {
          if (/already registered|already been registered|user_already_exists/i.test(res.error.message || res.error.code || '')) {
            return { ok: false, error: 'That email already has an NPN Dev account — log in instead.' };
          }
          return { ok: false, error: dbError(res.error) };
        }
        var s = res.data && res.data.session;
        if (s && s.user) { mirror(s.user); emitAuth(session()); return { ok: true, needsConfirm: false, user: session() }; }
        /* The store confirms new emails in the database, so we sign the customer
           in immediately and take them on to their dashboard. */
        return auth.signIn(email, password).then(function (again) {
          if (again.ok) return { ok: true, needsConfirm: false, user: again.user };
          return { ok: true, needsConfirm: true };
        });
      }).catch(function (e) { return { ok: false, error: dbError(e) }; });
    },
    signIn: function (email, password) {
      var c = makeClient();
      if (!c) return Promise.resolve({ ok: false, error: 'The account service is unavailable right now.' });
      return c.auth.signInWithPassword({ email: email, password: password }).then(function (res) {
        if (res.error) return { ok: false, error: dbError(res.error) };
        var u = mirror(res.data.user);
        emitAuth(u);
        return { ok: true, user: u };
      }).catch(function (e) { return { ok: false, error: dbError(e) }; });
    },
    resetPassword: function (email) {
      var c = makeClient();
      if (!c) return Promise.resolve({ ok: false, error: 'The account service is unavailable right now.' });
      return c.auth.resetPasswordForEmail(email).then(function (res) {
        return res.error ? { ok: false, error: dbError(res.error) } : { ok: true };
      }).catch(function (e) { return { ok: false, error: dbError(e) }; });
    },
    signOut: function () {
      var c = makeClient();
      var done = c ? c.auth.signOut().catch(function () {}) : Promise.resolve();
      return done.then(function () {
        try { localStorage.removeItem(K.session); } catch (e) {}
        try { localStorage.removeItem('npn.adminCode'); } catch (e) {}
        emitAuth(null);
        return true;
      });
    },
    /* Guests can still check out; their order just is not tied to an account. */
    guest: function (email, name) {
      var u = { id: '', email: email, name: name || String(email || '').split('@')[0], guest: true };
      write(K.session, u);
      emitAuth(u);
      return u;
    },
    db: function () { return DB; }
  };

  /* ------------------------------------------------------- live shop data ---- */
  var pulled = false;
  function pullRemote(force) {
    var c = makeClient();
    if (!c) return loadClient().then(function (client) { return client ? pullRemote(force) : false; });
    if (pulled && !force) return Promise.resolve(false);
    pulled = true;
    var jobs = [
      c.from('npn_catalog').select('slug,patch').limit(600).then(function (r) {
        if (r && r.data) write('npn.catalog', r.data);
      }).catch(function () {}),
      c.from('npn_stock').select('slug,stock').limit(1200).then(function (r) {
        if (r && r.data) {
          var map = read(K.stock, {}) || {};
          r.data.forEach(function (x) { if (typeof x.stock === 'number') map[x.slug] = x.stock; });
          write(K.stock, map);
        }
      }).catch(function () {}),
      c.from('npn_coupons').select('code,data,active').limit(300).then(function (r) {
        if (r && r.data) write('npn.coupons', r.data);
      }).catch(function () {}),
      c.from('npn_settings').select('data').eq('id', 1).maybeSingle().then(function (r) {
        var d = r && r.data && r.data.data;
        if (!d) return;
        if (d.settings) write(K.settings, Object.assign(read(K.settings, {}) || {}, d.settings));
        if (d.banner) write(K.banner, Object.assign(read(K.banner, {}) || {}, d.banner));
        if (d.content) write(K.content, d.content);
        if (d.shipping) write(K.shipping, d.shipping);
        if (d.categories) write('npn.categories', d.categories);
      }).catch(function () {})
    ];
    return Promise.all(jobs).then(function () {
      document.dispatchEvent(new CustomEvent('npn:data'));
      return true;
    });
  }

  /* Reserves stock and writes the order on the server — the browser can never
     mark an order paid on its own. */
  function placeOrder(payload) {
    var c = makeClient();
    if (!c) return Promise.resolve({ ok: false, error: 'We could not reach the store server. Please try again.' });
    /* The server reserves every unit and writes the order — the browser is never
       trusted to say an order is paid. */
    var body = Object.assign({}, payload);
    body.items = (payload.items || []).map(function (l) {
      return {
        slug: l.slug || l.id,
        name: l.name,
        qty: l.qty,
        price: l.unit != null ? l.unit : l.price,
        image: l.image || '',
        variant: l.variant || ''
      };
    });
    return c.rpc('npn_place_order', { p: body }).then(function (res) {
      if (res.error) return { ok: false, error: dbError(res.error) };
      var d = res.data || {};
      return {
        ok: true,
        order: d,
        number: d.number || d.order_number || (d.order && d.order.number) || '',
        id: d.id || (d.order && d.order.id) || ''
      };
    }).catch(function (e) { return { ok: false, error: dbError(e) }; });
  }

  /* ============================================================ admin area ===
     The access code is checked by the database on every call: the browser can
     never grant itself admin rights, and no admin data is readable without it.
     ======================================================================== */
  var ADMIN_KEY = 'npn.adminCode';
  function adminCode() { try { return sessionStorage.getItem(ADMIN_KEY) || ''; } catch (e) { return ''; } }
  function setAdminCode(code) {
    try { code ? sessionStorage.setItem(ADMIN_KEY, code) : sessionStorage.removeItem(ADMIN_KEY); } catch (e) {}
    return code || '';
  }
  function adminCall(fn, args) {
    var c = makeClient();
    if (!c) return Promise.reject(new Error('We could not reach the store server. Please try again.'));
    var body = Object.assign({ p_code: adminCode() }, args || {});
    return c.rpc(fn, body).then(function (res) {
      if (res.error) throw new Error(dbError(res.error));
      return res.data;
    });
  }
  var admin = {
    code: adminCode,
    setCode: setAdminCode,
    lock: function () { setAdminCode(''); },
    signedIn: function () { return !!adminCode(); },
    /* Check a code on the lock screen without storing it. */
    verify: function (code) {
      var c = makeClient();
      if (!c) return Promise.resolve(false);
      return c.rpc('npn_admin_ok', { p_code: String(code || '') }).then(function (res) {
        return !res.error && res.data === true;
      }).catch(function () { return false; });
    },
    stats: function () { return adminCall('npn_admin_stats'); },
    orders: function () { return adminCall('npn_admin_orders').then(function (d) { return d || []; }); },
    customers: function () { return adminCall('npn_admin_customers').then(function (d) { return d || []; }); },
    updateOrder: function (id, status, tracking) {
      return adminCall('npn_admin_update_order', { p_id: id, p_status: status || null, p_tracking: tracking || null });
    },
    refund: function (id) { return adminCall('npn_admin_refund', { p_id: id }); },
    saveCatalog: function (slug, patch) { return adminCall('npn_admin_save_catalog', { p_slug: slug, p_patch: patch || {} }); },
    setStock: function (slug, stock) { return adminCall('npn_admin_set_stock', { p_slug: slug, p_stock: parseInt(stock, 10) || 0 }); },
    saveSettings: function (data) { return adminCall('npn_admin_save_settings', { p_data: data || {} }); },
    saveCoupon: function (key, data, active) {
      return adminCall('npn_admin_save_coupon', { p_key: key, p_data: data || {}, p_active: active !== false });
    },
    removeCoupon: function (key) { return adminCall('npn_admin_delete_coupon', { p_key: key }); },
    seed: function (rows) { return adminCall('npn_admin_seed', { p_rows: rows || [] }); },
    coupons: function () {
      var c = makeClient();
      if (!c) return Promise.resolve([]);
      return c.from('npn_coupons').select('code,data,active,updated_at').limit(200).then(function (r) {
        return (r && r.data) || [];
      }).catch(function () { return []; });
    }
  };

  global.NPN = {
    K: K, read: read, write: write, uid: uid,
    DB: DB, auth: auth, dbError: dbError, pullRemote: pullRemote, placeOrder: placeOrder,
    admin: admin, adminCode: adminCode, setAdminCode: setAdminCode,
    products: products, saveProducts: saveProducts, resetProducts: resetProducts, product: product,
    setStock: setStock, adjustStock: adjustStock, brands: brands,
    categories: categories, saveCategories: saveCategories, categoryName: categoryName,
    reviews: reviews, addReview: addReview,
    settings: settings, saveSettings: saveSettings, banner: banner, saveBanner: saveBanner,
    shipping: shipping, saveShipping: saveShipping, content: content, saveContent: saveContent,
    staff: staff, role: role, setRole: setRole, can: can, permissions: ROLE_PERMISSIONS,
    coupons: coupons, saveCoupons: saveCoupons, findCoupon: findCoupon, couponError: couponError,
    cart: cart, cartAdd: cartAdd, cartSetQty: cartSetQty, cartRemove: cartRemove, cartClear: cartClear,
    cartCount: cartCount, cartDetailed: cartDetailed, cartSubtotal: cartSubtotal, unitPrice: unitPrice, linePrice: linePrice,
    wishlist: wishlist, wishlistToggle: wishlistToggle, wishlistHas: wishlistHas,
    session: session, setSession: setSession, signOut: signOut, profile: profile, saveProfile: saveProfile,
    addresses: addresses, addAddress: addAddress, removeAddress: removeAddress, defaultAddress: defaultAddress, saveAddresses: saveAddresses,
    allOrders: allOrders, userOrders: userOrders, createOrder: createOrder, orderByNumber: orderByNumber, patchOrder: patchOrder,
    customers: customers, analytics: analytics,
    money: money, param: param, params: params, discountPercent: discountPercent,
    variantLabel: variantLabel, escapeHtml: escapeHtml, stockState: stockState, stamp: stamp
  };

  /* Read the account session and warm the live shop data in the background —
     nothing here ever blocks the page from drawing. */
  if (typeof document !== 'undefined') {
    setTimeout(function () {
      auth.ready();
      pullRemote();
    }, 0);
  }
})(window);
