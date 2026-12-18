'use strict';
/**
 * NAVA API router — self-contained, no side effects at import time.
 * The host mounts it at /api/nava, so every path below is relative to that:
 *   GET    /settings
 *   GET    /slides
 *   GET    /poets
 *   GET    /books?poet=&q=&sort=&limit=
 *   GET    /books/:slug
 *   GET    /poem-categories
 *   GET    /poems?cat=&poet=&limit=
 *   POST   /orders
 *   GET    /orders                (admin)
 *   PATCH  /orders/:code/status   (admin)
 *   POST   /auth/login
 */
const express = require('express');
const Book = require('../models/Book');
const Poet = require('../models/Poet');
const Poem = require('../models/Poem');
const PoemCategory = require('../models/PoemCategory');
const Order = require('../models/Order');
const User = require('../models/User');
const Slide = require('../models/Slide');
const Setting = require('../models/Setting');
const { sign, requireAdmin } = require('../auth');
const SEED = require('../data');

const router = express.Router();

const fa = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const money = (n) => fa(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬')) + ' تومان';

let poetIndex = null;
async function poetsBySlug() {
  if (!poetIndex) {
    const poets = await Poet.find().lean();
    poetIndex = poets.reduce((acc, p) => { acc[p.slug] = p; return acc; }, {});
  }
  return poetIndex;
}

function enrich(book, poets) {
  const p = poets[book.poetSlug] || {};
  return Object.assign({}, book, {
    poetName: p.name || '',
    poetFull: p.full || '',
    priceLabel: money(book.price),
    oldPriceLabel: book.oldPrice ? money(book.oldPrice) : '',
    ratingLabel: fa(Number(book.rating).toFixed(1)),
    reviewsLabel: fa(book.reviews),
    soldLabel: fa(book.sold),
    pagesLabel: fa(book.pages) + ' صفحة',
    yearLabel: fa(book.year),
    stockLabel: book.stock > 0 ? fa(book.stock) + ' نسخة في المخزون' : 'غير متوفر'
  });
}

router.get('/settings', async (req, res) => {
  try {
    const doc = await Setting.findOne({ key: 'site' }).lean();
    res.json(doc && doc.value ? doc.value : SEED.settings);
  } catch (e) {
    res.status(500).json({ error: 'settings unavailable' });
  }
});

router.get('/slides', async (req, res) => {
  try {
    const slides = await Slide.find().sort({ order: 1 }).lean();
    res.json(slides.length ? slides : SEED.slides);
  } catch (e) {
    res.status(500).json({ error: 'slides unavailable' });
  }
});

router.get('/poets', async (req, res) => {
  try {
    res.json(await Poet.find().sort({ _id: 1 }).lean());
  } catch (e) {
    res.status(500).json({ error: 'poets unavailable' });
  }
});

router.get('/books', async (req, res) => {
  try {
    const { poet, q, sort, limit } = req.query;
    const filter = {};
    if (poet) filter.poetSlug = String(poet);
    if (q) {
      const rx = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: rx }, { blurb: rx }];
    }
    const sortMap = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      rating: { rating: -1 },
      newest: { year: -1, sold: -1 }
    };
    let query = Book.find(filter).sort(sortMap[String(sort)] || { order: 1 });
    if (limit) query = query.limit(Math.min(Number(limit) || 12, 60));
    const [books, poets] = await Promise.all([query.lean(), poetsBySlug()]);
    res.json(books.map((b) => enrich(b, poets)));
  } catch (e) {
    res.status(500).json({ error: 'books unavailable' });
  }
});

router.get('/books/:slug', async (req, res) => {
  try {
    const book = await Book.findOne({ slug: req.params.slug }).lean();
    if (!book) return res.status(404).json({ error: 'book not found' });
    const poets = await poetsBySlug();
    res.json(enrich(book, poets));
  } catch (e) {
    res.status(500).json({ error: 'book unavailable' });
  }
});

router.get('/poem-categories', async (req, res) => {
  try {
    const [cats, poems, poets] = await Promise.all([
      PoemCategory.find().sort({ order: 1 }).lean(),
      Poem.find().sort({ date: -1 }).lean(),
      poetsBySlug()
    ]);
    res.json(cats.map((c) => {
      const list = poems.filter((p) => p.cat === c.slug).map((p) => ({
        id: p.id, cat: p.cat, lines: p.lines, likes: p.likes, date: p.date,
        poetSlug: p.poet,
        poetName: (poets[p.poet] || {}).name || '',
        poetPortrait: (poets[p.poet] || {}).portrait || ''
      }));
      return { slug: c.slug, name: c.name, desc: c.desc, count: list.length, poems: list.slice(0, 9) };
    }));
  } catch (e) {
    res.status(500).json({ error: 'categories unavailable' });
  }
});

router.get('/poems', async (req, res) => {
  try {
    const { cat, poet, limit } = req.query;
    const filter = {};
    if (cat) filter.cat = String(cat);
    if (poet) filter.poet = String(poet);
    let query = Poem.find(filter).sort({ date: -1 });
    if (limit) query = query.limit(Math.min(Number(limit) || 20, 200));
    const [poems, poets] = await Promise.all([query.lean(), poetsBySlug()]);
    res.json(poems.map((p) => ({
      id: p.id, cat: p.cat, likes: p.likes, date: p.date, lines: p.lines,
      poetSlug: p.poet,
      poetName: (poets[p.poet] || {}).name || '',
      poetPortrait: (poets[p.poet] || {}).portrait || ''
    })));
  } catch (e) {
    res.status(500).json({ error: 'poems unavailable' });
  }
});

router.post('/orders', async (req, res) => {
  try {
    const body = req.body || {};
    const customer = body.customer || {};
    const items = Array.isArray(body.items) ? body.items : [];
    if (!items.length) return res.status(400).json({ error: 'سلة الشراء فارغة.' });
    if (!customer.name || !customer.phone || !customer.email || !customer.address) {
      return res.status(400).json({ error: 'بيانات التوصيل غير مكتملة.' });
    }
    // Re-price from the catalogue so a tampered client cannot set its own totals.
    const books = await Book.find({ slug: { $in: items.map((i) => i.slug) } }).lean();
    const priceOf = books.reduce((acc, b) => { acc[b.slug] = b.price; return acc; }, {});
    const priced = items.map((i) => ({
      slug: i.slug,
      title: i.title || '',
      price: priceOf[i.slug] != null ? priceOf[i.slug] : Number(i.price) || 0,
      qty: Math.max(1, Math.min(20, Number(i.qty) || 1))
    }));
    const subtotal = priced.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal >= 700000 ? 0 : 45000;
    const order = await Order.create({
      code: 'NV-2026-' + Math.floor(1000 + Math.random() * 9000),
      customer: {
        name: customer.name, phone: customer.phone, email: customer.email,
        city: customer.city || '', address: customer.address, postal: customer.postal || ''
      },
      items: priced,
      shipping,
      total: subtotal + shipping,
      payment: body.payment || 'الدفع عند الاستلام',
      delivery: body.delivery || 'بريد سريع',
      note: body.note || '',
      status: 'pending'
    });
    res.status(201).json(order.toObject());
  } catch (e) {
    res.status(500).json({ error: 'تعذّر تسجيل الطلب.' });
  }
});

router.get('/orders', requireAdmin, async (req, res) => {
  try {
    res.json(await Order.find().sort({ createdAt: -1 }).limit(200).lean());
  } catch (e) {
    res.status(500).json({ error: 'orders unavailable' });
  }
});

router.patch('/orders/:code/status', requireAdmin, async (req, res) => {
  try {
    const allowed = ['pending', 'shipped', 'delivered', 'canceled'];
    const status = String((req.body || {}).status || '');
    if (allowed.indexOf(status) === -1) return res.status(400).json({ error: 'invalid status' });
    const order = await Order.findOneAndUpdate({ code: req.params.code }, { status }, { new: true }).lean();
    if (!order) return res.status(404).json({ error: 'order not found' });
    res.json(order);
  } catch (e) {
    res.status(500).json({ error: 'status update failed' });
  }
});

router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const user = await User.findOne({ email: String(email || '').trim().toLowerCase() }).lean();
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' });
    }
    const safe = { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
    res.json({ token: sign(safe), user: safe });
  } catch (e) {
    res.status(500).json({ error: 'login failed' });
  }
});

module.exports = router;
