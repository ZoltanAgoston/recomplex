// Exporta los textos que usa scripts/og.py para las tarjetas Open Graph.
//   node scripts/og-texts.mjs
import fs from 'node:fs';
import en from '../content/en.js';
import hu from '../content/hu.js';
import ro from '../content/ro.js';
import es from '../content/es.js';

const out = {};
for (const [code, c] of Object.entries({ en, hu, ro, es })) {
  out[code] = {
    eyebrow: c.hero.eyebrow,
    title: c.hero.titleLead,
    accent: c.hero.titleAccent,
  };
}
process.stdout.write(JSON.stringify(out, null, 1));
