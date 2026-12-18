'use strict';
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'nava-dev-secret-change-me';

function sign(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role, name: user.name }, SECRET, { expiresIn: '7d' });
}
function verify(token) {
  try { return jwt.verify(token, SECRET); } catch (e) { return null; }
}
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const claims = token ? verify(token) : null;
  if (!claims || claims.role !== 'admin') {
    return res.status(401).json({ error: 'دسترسی مدیر لازم است.' });
  }
  req.user = claims;
  next();
}
module.exports = { sign, verify, requireAdmin, SECRET };
