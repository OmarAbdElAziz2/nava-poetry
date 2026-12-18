'use strict';
const mongoose = require('mongoose');

/**
 * Connects using the shared environment contract:
 *   MONGODB_URI  full connection string (mongodb:// or mongodb+srv://)
 *   DB_NAME      database name (Atlas connection strings often omit it)
 * Falls back to a local mongod for development.
 */
async function connect(uri, dbName) {
  const target = uri || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const name = dbName || process.env.DB_NAME || 'nava';
  mongoose.set('strictQuery', true);
  await mongoose.connect(target, { dbName: name, serverSelectionTimeoutMS: 10000 });
  return mongoose.connection;
}

module.exports = { connect, mongoose };
