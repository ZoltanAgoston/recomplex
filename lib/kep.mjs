// Képméret kiolvasása build közben (JPEG / PNG / WebP), függőség nélkül.
// A dobozok aspect-ratio-ja így pontosan a kép arányát követi, nincs levágás.
import { readFileSync, existsSync } from 'node:fs';

const tar = new Map();
export function kepMeret(fajl) {
  if (tar.has(fajl)) return tar.get(fajl);
  let m = null;
  try {
    if (existsSync(fajl)) {
      const b = readFileSync(fajl);
      if (b[0] === 0x89 && b[1] === 0x50) m = { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
      else if (b[0] === 0xff && b[1] === 0xd8) {
        let i = 2;
        while (i < b.length) {
          if (b[i] !== 0xff) { i++; continue; }
          const k = b[i + 1], hossz = b.readUInt16BE(i + 2);
          if (k >= 0xc0 && k <= 0xcf && k !== 0xc4 && k !== 0xc8 && k !== 0xcc) { m = { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) }; break; }
          i += 2 + hossz;
        }
      } else if (b.toString('ascii', 8, 12) === 'WEBP') {
        const t = b.toString('ascii', 12, 16);
        if (t === 'VP8X') m = { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
        else if (t === 'VP8 ') m = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
        else if (t === 'VP8L') { const n = b.readUInt32LE(21); m = { w: (n & 0x3fff) + 1, h: ((n >> 14) & 0x3fff) + 1 }; }
      }
    }
  } catch (e) { m = null; }
  tar.set(fajl, m);
  return m;
}
// CSS aspect-ratio érték, pl. "1400 / 787"; ha nem olvasható, a megadott tartalék
export function arany(fajl, tartalek = '16 / 9') {
  const m = kepMeret(fajl);
  return m ? `${m.w} / ${m.h}` : tartalek;
}
