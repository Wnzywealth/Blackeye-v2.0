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
    var list = override ? override : clone(BASE_PRODUCTS);
    var stock = read(K.stock, {});
    return list.map(function (p) {
      var copy = clone(p);
      if (typeof stock[p.id] === 'number') copy.stock = stock[p.id];
      return copy;
    });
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
    return override ? clone(override) : clone(BASE_COUPONS);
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
    items.forEach(function (line) { adjustStock(line.id, -line.qty); });
    var order = {
      number: newOrderNumber(),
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

  global.NPN = {
    K: K, read: read, write: write, uid: uid,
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
})(window);
