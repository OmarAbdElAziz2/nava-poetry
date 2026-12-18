/* NAVA data layer.
   Every view reads through this object, exactly the way it would read a REST API.
   With NAVA_CONFIG.API_BASE set it calls the live Express router mounted at /api/nava;
   otherwise, or if any call fails, it answers from the seeded module in data/seed.js.
   Orders, sessions and carts are persisted in localStorage so a visitor can use the
   whole flow and see it again in the admin view. */
(function () {
  'use strict';

  var SEED = window.NAVA_SEED;
  var CFG = window.NAVA_CONFIG || {};
  var LS = {
    cart: 'nava.cart.v1',
    orders: 'nava.orders.v1',
    session: 'nava.session.v1',
    likes: 'nava.likes.v1',
    seeded: 'nava.seeded.v1'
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
  function delay(v, ms) {
    return new Promise(function (res) { setTimeout(function () { res(clone(v)); }, ms || 40); });
  }
  function fa(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; });
  }
  function money(n) {
    return fa(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬')) + ' تومان';
  }
  function orderSeed() {
    if (!read(LS.seeded, false)) {
      write(LS.orders, SEED.demoOrders.slice());
      write(LS.seeded, true);
    }
  }
  orderSeed();

  /* ---- remote call with graceful fallback ---- */
  function remote(path, options) {
    var base = (CFG.API_BASE || '').replace(/\/+$/, '');
    if (!base) return Promise.resolve(null);
    var url = base + '/api/' + (CFG.SLUG || 'nava') + path;
    var opts = options || {};
    var headers = { 'Accept': 'application/json' };
    if (opts.body) headers['Content-Type'] = 'application/json';
    if (opts.token) headers['Authorization'] = 'Bearer ' + opts.token;
    return fetch(url, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('api ' + r.status);
      return r.json();
    }).catch(function () { return null; });
  }
  function withFallback(path, options, localFn) {
    return remote(path, options).then(function (data) {
      if (data === null || typeof data === 'undefined') return localFn();
      return data;
    });
  }

  /* ---- seed-backed queries ---- */
  function poetBySlug(slug) {
    for (var i = 0; i < SEED.poets.length; i++) if (SEED.poets[i].slug === slug) return SEED.poets[i];
    return null;
  }
  function bookBySlug(slug) {
    for (var i = 0; i < SEED.books.length; i++) if (SEED.books[i].slug === slug) return SEED.books[i];
    return null;
  }
  function enrichBook(b) {
    var out = clone(b);
    var p = poetBySlug(b.poetSlug);
    out.poetName = p ? p.name : '';
    out.poetFull = p ? p.full : '';
    out.priceLabel = money(b.price);
    out.oldPriceLabel = b.oldPrice ? money(b.oldPrice) : '';
    out.ratingLabel = fa(Number(b.rating).toFixed(1));
    out.reviewsLabel = fa(b.reviews);
    out.soldLabel = fa(b.sold);
    out.pagesLabel = fa(b.pages) + ' صفحه';
    out.yearLabel = fa(b.year);
    out.stockLabel = b.stock > 0 ? (fa(b.stock) + ' نسخه در انبار') : 'ناموجود';
    return out;
  }
  function localBooks(q) {
    var list = SEED.books.slice();
    q = q || {};
    if (q.poet) list = list.filter(function (b) { return b.poetSlug === q.poet; });
    if (q.q) {
      var term = q.q.trim();
      list = list.filter(function (b) {
        var p = poetBySlug(b.poetSlug);
        return (b.title + ' ' + (p ? p.name + ' ' + p.full : '')).indexOf(term) !== -1;
      });
    }
    if (q.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (q.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (q.sort === 'rating') list.sort(function (a, b) { return b.rating - a.rating; });
    else list.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    if (q.limit) list = list.slice(0, q.limit);
    return list.map(enrichBook);
  }
  function localPoems(q) {
    q = q || {};
    var list = SEED.poems.slice();
    if (q.cat) list = list.filter(function (p) { return p.cat === q.cat; });
    if (q.poet) list = list.filter(function (p) { return p.poet === q.poet; });
    list.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    if (q.limit) list = list.slice(0, q.limit);
    return list.map(function (p) {
      var poet = poetBySlug(p.poet);
      return {
        id: p.id, cat: p.cat, likes: p.likes, date: p.date, lines: p.lines.slice(),
        poetSlug: p.poet, poetName: poet ? poet.name : '', poetPortrait: poet ? poet.portrait : ''
      };
    });
  }
  function localCategories() {
    return SEED.poemCategories.slice().sort(function (a, b) { return a.order - b.order; }).map(function (c) {
      var poems = localPoems({ cat: c.slug });
      return {
        slug: c.slug, name: c.name, desc: c.desc, count: poems.length,
        poems: poems.slice(0, 9)
      };
    });
  }

  /* ---- cart ---- */
  function cart() {
    var raw = read(LS.cart, []);
    return raw.map(function (line) {
      var b = bookBySlug(line.slug);
      if (!b) return null;
      return { slug: b.slug, title: b.title, price: b.price, qty: line.qty, image: b.image, accent: b.accent };
    }).filter(Boolean);
  }
  function saveCart(lines) {
    write(LS.cart, lines.map(function (l) { return { slug: l.slug, qty: l.qty }; }));
    document.dispatchEvent(new CustomEvent('nava:cart'));
    return lines;
  }

  var API = {
    /* ---------- catalogue ---------- */
    settings: function () {
      return withFallback('/settings', {}, function () { return SEED.settings; });
    },
    slides: function () {
      return withFallback('/slides', {}, function () { return SEED.slides; });
    },
    poets: function () {
      return withFallback('/poets', {}, function () { return SEED.poets; });
    },
    books: function (q) {
      var qs = [];
      q = q || {};
      if (q.poet) qs.push('poet=' + encodeURIComponent(q.poet));
      if (q.q) qs.push('q=' + encodeURIComponent(q.q));
      if (q.sort) qs.push('sort=' + encodeURIComponent(q.sort));
      if (q.limit) qs.push('limit=' + encodeURIComponent(q.limit));
      var path = '/books' + (qs.length ? '?' + qs.join('&') : '');
      return withFallback(path, {}, function () { return localBooks(q); });
    },
    book: function (slug) {
      return withFallback('/books/' + encodeURIComponent(slug), {}, function () {
        var b = bookBySlug(slug);
        return b ? enrichBook(b) : null;
      });
    },
    poemCategories: function () {
      return withFallback('/poem-categories', {}, localCategories);
    },
    poems: function (q) {
      var qs = [];
      q = q || {};
      if (q.cat) qs.push('cat=' + encodeURIComponent(q.cat));
      if (q.poet) qs.push('poet=' + encodeURIComponent(q.poet));
      if (q.limit) qs.push('limit=' + encodeURIComponent(q.limit));
      var path = '/poems' + (qs.length ? '?' + qs.join('&') : '');
      return withFallback(path, {}, function () { return localPoems(q); });
    },
    credits: function () { return delay(SEED.credits, 0); },
    money: money,
    fa: fa,

    /* ---------- cart ---------- */
    cart: cart,
    addToCart: function (slug, qty) {
      var lines = cart();
      var found = null;
      for (var i = 0; i < lines.length; i++) if (lines[i].slug === slug) found = lines[i];
      if (found) found.qty += (qty || 1);
      else {
        var b = bookBySlug(slug);
        if (!b) return lines;
        lines.push({ slug: b.slug, title: b.title, price: b.price, qty: qty || 1, image: b.image, accent: b.accent });
      }
      return saveCart(lines);
    },
    setQty: function (slug, qty) {
      var lines = cart().filter(function (l) { return l.slug !== slug; });
      if (qty > 0) {
        var b = bookBySlug(slug);
        if (b) lines.push({ slug: b.slug, title: b.title, price: b.price, qty: qty, image: b.image, accent: b.accent });
      }
      return saveCart(lines);
    },
    removeFromCart: function (slug) { return API.setQty(slug, 0); },
    clearCart: function () { return saveCart([]); },
    cartTotals: function () {
      var lines = cart();
      var count = 0, subtotal = 0;
      lines.forEach(function (l) { count += l.qty; subtotal += l.price * l.qty; });
      var freeOver = (SEED.settings.shipping || {}).freeOver || 700000;
      var shipCost = (SEED.settings.shipping || {}).cost || 45000;
      var shipping = count === 0 ? 0 : (subtotal >= freeOver ? 0 : shipCost);
      return {
        count: count, subtotal: subtotal, shipping: shipping, total: subtotal + shipping,
        subtotalLabel: money(subtotal), shippingLabel: shipping === 0 ? 'رایگان' : money(shipping),
        totalLabel: money(subtotal + shipping), freeOverLabel: money(freeOver)
      };
    },

    /* ---------- orders ---------- */
    createOrder: function (payload) {
      var totals = API.cartTotals();
      var lines = cart();
      var body = {
        customer: payload.customer, note: payload.note || '',
        payment: payload.payment, delivery: payload.delivery,
        items: lines.map(function (l) { return { slug: l.slug, title: l.title, price: l.price, qty: l.qty }; }),
        shipping: totals.shipping,
        total: totals.total
      };
      return remote('/orders', { method: 'POST', body: body }).then(function (saved) {
        var order = saved || {
          code: 'NV-1403-' + Math.floor(1050 + Math.random() * 900),
          createdAt: new Date().toISOString(),
          customer: body.customer, note: body.note,
          items: body.items, shipping: body.shipping, total: body.total,
          payment: body.payment, delivery: body.delivery, status: 'pending'
        };
        var orders = read(LS.orders, []);
        orders.unshift(order);
        write(LS.orders, orders);
        API.clearCart();
        return clone(order);
      });
    },
    myOrders: function () {
      var s = API.session();
      var email = s && s.user ? s.user.email : null;
      var orders = read(LS.orders, []);
      if (!email) return delay([]);
      return delay(orders.filter(function (o) { return o.customer && o.customer.email === email; }));
    },
    orders: function () {
      var s = API.session();
      var token = s && s.token;
      return withFallback('/orders', { token: token }, function () {
        return read(LS.orders, []);
      });
    },
    setOrderStatus: function (code, status) {
      var s = API.session();
      var token = s && s.token;
      return remote('/orders/' + encodeURIComponent(code) + '/status', {
        method: 'PATCH', token: token, body: { status: status }
      }).then(function (res) {
        var orders = read(LS.orders, []);
        orders = orders.map(function (o) { if (o.code === code) o.status = status; return o; });
        write(LS.orders, orders);
        return res || { code: code, status: status };
      });
    },

    /* ---------- auth ---------- */
    login: function (email, password) {
      return remote('/auth/login', { method: 'POST', body: { email: email, password: password } })
        .then(function (res) {
          if (res && res.user) {
            write(LS.session, { token: res.token || 'local', user: res.user });
            return { ok: true, user: res.user };
          }
          var match = SEED.users.filter(function (u) {
            return u.email.toLowerCase() === String(email || '').trim().toLowerCase() && u.password === password;
          })[0];
          if (!match) return { ok: false, error: 'ایمیل یا گذرواژه درست نیست.' };
          var user = { id: match.id, name: match.name, email: match.email, role: match.role };
          write(LS.session, { token: 'local-' + match.id, user: user });
          return { ok: true, user: user };
        });
    },
    logout: function () { localStorage.removeItem(LS.session); return true; },
    session: function () { return read(LS.session, null); },

    /* ---------- likes ---------- */
    likes: function () { return read(LS.likes, {}); },
    toggleLike: function (id) {
      var likes = read(LS.likes, {});
      likes[id] = !likes[id];
      write(LS.likes, likes);
      return likes[id];
    }
  };

  window.API = API;
})();
