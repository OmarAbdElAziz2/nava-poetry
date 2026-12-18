/* Single switch for the live API.
   Empty string  -> the site reads the seeded module (static demo, always works).
   Set to a URL  -> the data layer calls <API_BASE>/api/nava/... and only falls back
                    to the seeded module if that call fails.
   This is the only value that changes when the Express service goes live. */
window.NAVA_CONFIG = {
  API_BASE: '',
  SLUG: 'nava',
  BRAND: 'NAVA'
};
