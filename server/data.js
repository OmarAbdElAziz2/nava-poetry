'use strict';
/* One source of truth for seeded content: the same module the static demo reads.
   The browser file assigns window.NAVA_SEED, so it is evaluated in a tiny sandbox. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const file = path.join(__dirname, '..', 'assets', 'js', 'data', 'seed.js');
const code = fs.readFileSync(file, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(code, sandbox, { filename: file });
module.exports = sandbox.window.NAVA_SEED;
