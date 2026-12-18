'use strict';
/* Local development entry point: connects to MongoDB, then listens. */
const { connect } = require('./db');
const app = require('./app');

const PORT = process.env.PORT || 4000;

connect()
  .then((conn) => {
    console.log('[nava] mongo connected:', conn.name);
    app.listen(PORT, () => console.log('[nava] api on http://localhost:' + PORT + '/api/nava'));
  })
  .catch((err) => {
    console.error('[nava] mongo connection failed:', err.message);
    process.exit(1);
  });
