'use strict';
/* Seed the MongoDB database from the same content module the static demo reads.
   Usage:  MONGODB_URI=... DB_NAME=nava npm run seed
   Safe to re-run: it wipes the six collections it owns and inserts fresh. */
const { connect, mongoose } = require('./db');
const SEED = require('./data');

const Book = require('./models/Book');
const Poet = require('./models/Poet');
const Poem = require('./models/Poem');
const PoemCategory = require('./models/PoemCategory');
const Order = require('./models/Order');
const User = require('./models/User');
const Slide = require('./models/Slide');
const Setting = require('./models/Setting');

async function seed() {
  const conn = await connect();
  console.log('[seed] connected to', conn.name);

  await Promise.all([
    Book.deleteMany({}), Poet.deleteMany({}), Poem.deleteMany({}),
    PoemCategory.deleteMany({}), Order.deleteMany({}), User.deleteMany({}),
    Slide.deleteMany({}), Setting.deleteMany({})
  ]);

  await Poet.insertMany(SEED.poets);
  await Book.insertMany(SEED.books);
  await PoemCategory.insertMany(SEED.poemCategories);
  await Poem.insertMany(SEED.poems);
  await Slide.insertMany(SEED.slides.map((s, i) => Object.assign({ order: i }, s)));
  await Setting.create({ key: 'site', value: SEED.settings });

  await User.insertMany(SEED.users.map((u) => ({
    name: u.name, email: u.email, password: u.password, role: u.role, phone: u.phone || ''
  })));

  await Order.insertMany(SEED.demoOrders.map((o) => ({
    code: o.code,
    customer: o.customer,
    items: o.items,
    shipping: o.shipping,
    total: o.total,
    payment: o.payment,
    delivery: o.delivery,
    note: o.note || '',
    status: o.status,
    createdAt: new Date(o.createdAt),
    updatedAt: new Date(o.createdAt)
  })));

  const counts = {
    poets: await Poet.countDocuments(),
    books: await Book.countDocuments(),
    categories: await PoemCategory.countDocuments(),
    poems: await Poem.countDocuments(),
    slides: await Slide.countDocuments(),
    users: await User.countDocuments(),
    orders: await Order.countDocuments()
  };
  console.log('[seed] inserted', counts);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
