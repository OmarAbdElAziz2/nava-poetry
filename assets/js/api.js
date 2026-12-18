/* NAVA data layer.
   Every view reads through this object, exactly the way it would read a REST API.
   With NAVA_CONFIG.API_BASE set it calls the live Express router mounted at /api/nava;
   otherwise, or if any call fails, it answers from the seeded module in data/seed.js.
   Content edited in the admin dashboard, orders, sessions and carts are persisted in
   localStorage so a visitor can run the whole flow and see it again in the admin view. */
(function () {
  'use strict';

  var SEED = window.NAVA_SEED;
  var CFG = window.NAVA_CONFIG || {};
  var LS = {
    cart: 'nava.cart.v1',
    orders: 'nava.orders.v1',
    session: 'nava.session.v1',
    likes: 'nava.likes.v1',
    seeded: 'nava.seeded.v1',
    content: 'nava.content.v1'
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
  function num(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function money(n) {
    return num(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬')) + ' تومان';
  }
  function orderSeed() {
    if (!read(LS.seeded, false)) {
      write(LS.orders, SEED.demoOrders.slice());
      write(LS.seeded, true);
    }
  }
  orderSeed();

  /* ---- editable content store (what the admin dashboard writes to) ---- */
  function freshContent() {
    return {
      settings: clone(SEED.settings),
      slides: clone(SEED.slides),
      poets: clone(SEED.poets),
      books: clone(SEED.books),
      poemCategories: clone(SEED.poemCategories),
      poems: clone(SEED.poems)
    };
  }
  function content() {
    var c = read(LS.content, null);
    if (!c || !c.books) { c = freshContent(); write(LS.content, c); }
    return c;
  }
  function saveContent(c) { write(LS.content, c); return c; }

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

  /* ---- lookups ---- */
  function poetBySlug(slug) {
    var poets = content().poets;
    for (var i = 0; i < poets.length; i++) if (poets[i].slug === slug) return poets[i];
    return null;
  }
  function bookBySlug(slug) {
    var books = content().books;
    for (var i = 0; i < books.length; i++) if (books[i].slug === slug) return books[i];
    return null;
  }
  function enrichBook(b) {
    var out = clone(b);
    var p = poetBySlug(b.poetSlug);
    out.poetName = p ? p.name : '';
    out.poetFull = p ? p.full : '';
    out.priceLabel = money(Number(b.price) || 0);
    out.oldPriceLabel = b.oldPrice ? money(Number(b.oldPrice)) : '';
    out.ratingLabel = num(Number(b.rating).toFixed(1));
    out.reviewsLabel = num(b.reviews || 0);
    out.soldLabel = num(b.sold || 0);
    out.pagesLabel = num(b.pages || 0) + ' صفحة';
    out.yearLabel = num(b.year || '');
    out.stockLabel = b.stock > 0 ? (num(b.stock) + ' نسخة في المخزون') : 'غير متوفر';
    return out;
  }
  function localBooks(q) {
    var list = content().books.slice();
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
    else list.sort(function (a, b) { return (a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order); });
    if (q.limit) list = list.slice(0, q.limit);
    return list.map(enrichBook);
  }
  function localPoems(q) {
    q = q || {};
    var list = content().poems.slice();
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
    return content().poemCategories.slice().sort(function (a, b) { return a.order - b.order; }).map(function (c) {
      var poems = localPoems({ cat: c.slug });
      return { slug: c.slug, name: c.name, desc: c.desc, count: poems.length, poems: poems.slice(0, 9) };
    });
  }

  /* ---- cart ---- */
  function cart() {
    var raw = read(LS.cart, []);
    return raw.map(function (line) {
      var b = bookBySlug(line.slug);
      if (!b) return null;
      return { slug: b.slug, title: b.title, price: Number(b.price), qty: line.qty, image: b.image, accent: b.accent };
    }).filter(Boolean);
  }
  function saveCart(lines) {
    write(LS.cart, lines.map(function (l) { return { slug: l.slug, qty: l.qty }; }));
    document.dispatchEvent(new CustomEvent('nava:cart'));
    return lines;
  }

  /* ---- admin mutations (local store; the live API would take the same shapes) ---- */
  /* A book added in the dashboard goes to the front of the newest-books row. */
  function firstOrder(list) {
    var min = Infinity;
    list.forEach(function (b) { if (Number(b.order) < min) min = Number(b.order); });
    return isFinite(min) ? min - 1 : 1;
  }
  function slugify(text) {
    return String(text || '')
      .trim().toLowerCase()
      .replace(/[\s\u200c]+/g, '-')
      .replace(/[^a-z0-9\-]/g, '')
      .replace(/-+/g, '-') || 'item-' + Math.floor(Math.random() * 9000 + 1000);
  }

  var API = {
    /* ---------- catalogue ---------- */
    settings: function () {
      return withFallback('/settings', {}, function () { return content().settings; });
    },
    slides: function () {
      return withFallback('/slides', {}, function () { return content().slides; });
    },
    poets: function () {
      return withFallback('/poets', {}, function () { return content().poets; });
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
    num: num,
    slugify: slugify,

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
        lines.push({ slug: b.slug, title: b.title, price: Number(b.price), qty: qty || 1, image: b.image, accent: b.accent });
      }
      return saveCart(lines);
    },
    setQty: function (slug, qty) {
      var lines = cart().filter(function (l) { return l.slug !== slug; });
      if (qty > 0) {
        var b = bookBySlug(slug);
        if (b) lines.push({ slug: b.slug, title: b.title, price: Number(b.price), qty: qty, image: b.image, accent: b.accent });
      }
      return saveCart(lines);
    },
    removeFromCart: function (slug) { return API.setQty(slug, 0); },
    clearCart: function () { return saveCart([]); },
    cartTotals: function () {
      var lines = cart();
      var count = 0, subtotal = 0;
      lines.forEach(function (l) { count += l.qty; subtotal += l.price * l.qty; });
      var shipping = content().settings.shipping || { cost: 45000, freeOver: 700000 };
      var shipCost = Number(shipping.cost) || 0;
      var freeOver = Number(shipping.freeOver) || 0;
      var cost = count === 0 ? 0 : (subtotal >= freeOver ? 0 : shipCost);
      return {
        count: count, subtotal: subtotal, shipping: cost, total: subtotal + cost,
        subtotalLabel: money(subtotal), shippingLabel: cost === 0 ? 'مجاني' : money(cost),
        totalLabel: money(subtotal + cost), freeOverLabel: money(freeOver)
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
          code: 'NV-2026-' + Math.floor(1050 + Math.random() * 900),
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
        var orders = read(LS.orders, []).map(function (o) { if (o.code === code) o.status = status; return o; });
        write(LS.orders, orders);
        return res || { code: code, status: status };
      });
    },

    /* ---------- admin content CRUD ---------- */
    raw: function (entity) { return clone(content()[entity]); },
    saveEntity: function (entity, obj) {
      var c = content();
      var list = c[entity];
      if (!list) return Promise.reject(new Error('unknown entity: ' + entity));
      var idField = entity === 'poems' ? 'id' : 'slug';
      var isNew = !obj[idField] || !list.some(function (x) { return x[idField] === obj[idField]; });
      var record = clone(obj);
      if (isNew) {
        if (!record[idField]) record[idField] = slugify(record.title || record.name || record.id);
        if (entity === 'books' && !record.order) record.order = firstOrder(list);
        list.push(record);
      } else {
        for (var i = 0; i < list.length; i++) {
          if (list[i][idField] === record[idField]) { list[i] = Object.assign({}, list[i], record); break; }
        }
      }
      saveContent(c);
      document.dispatchEvent(new CustomEvent('nava:content'));
      return delay(record, 30);
    },
    deleteEntity: function (entity, id) {
      var c = content();
      var idField = entity === 'poems' ? 'id' : 'slug';
      c[entity] = c[entity].filter(function (x) { return x[idField] !== id; });
      saveContent(c);
      document.dispatchEvent(new CustomEvent('nava:content'));
      return delay({ deleted: id }, 30);
    },
    saveSettings: function (patch) {
      var c = content();
      c.settings = Object.assign({}, c.settings, patch);
      saveContent(c);
      document.dispatchEvent(new CustomEvent('nava:content'));
      return delay(c.settings, 30);
    },
    resetContent: function () {
      saveContent(freshContent());
      document.dispatchEvent(new CustomEvent('nava:content'));
      return delay(true, 30);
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
          if (!match) return { ok: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' };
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
