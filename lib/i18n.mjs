// Többnyelvű build segédfüggvények.
// A magyar oldal a forrás: a kész HTML szövegcsomópontjait és szöveges attribútumait
// az i18n/<nyelv>.json szótár alapján cseréljük (kulcs = magyar szöveg, érték = fordítás).
// Így a tartalom (content/hu.js) és a sablonok fix szövegei egy helyen fordíthatók,
// és egy új nyelv csak egy új JSON fájl.
import { esc } from './html.mjs';

export const NYELVEK = ['hu', 'en', 'de', 'es', 'ro'];
export const NYELV_NEV = { hu: 'Magyar', en: 'English', de: 'Deutsch', es: 'Español', ro: 'Română' };

const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const VAN_BETU = /[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű]/;
// Build-adatok (verzió, ág, commit) és a jelvénycímkék nem fordítandók
const NEM_FORDIT = /^(v\d+\.\d+\.\d+|[0-9a-f]{7}|preview|main|unknown|dev|VERSION:|BRANCH:|COMMIT:)$/;
const CIM_VEG = ' | ReComplex Kft.';

// Egy szöveg fordítása; a hiányzókat a `hiany` halmazba gyűjti
function szo(eredeti, dict, hiany) {
  const t = unesc(eredeti).trim();
  if (!t || !VAN_BETU.test(t) || NEM_FORDIT.test(t)) return null;
  if (Object.prototype.hasOwnProperty.call(dict, t)) return dict[t];
  if (t.endsWith(CIM_VEG)) { const e = t.slice(0, -CIM_VEG.length); if (dict[e] != null) return dict[e] + CIM_VEG; }
  if (hiany) hiany.add(t);
  return null;
}

// A HTML szövegeinek fordítása (script és style tartalma kimarad)
export function forditHtml(html, dict, hiany) {
  const reszek = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/);
  return reszek.map((r, i) => {
    if (i % 2) return r;
    // attribútumok
    r = r.replace(/\s(alt|title|aria-label|placeholder|content)="([^"]*)"/g, (m, a, v) => {
      const f = szo(v, dict, a === 'content' && (!/\s/.test(v.trim()) || /=|https?:/.test(v)) ? null : hiany);
      return f == null ? m : ` ${a}="${esc(f)}"`;
    });
    // szövegcsomópontok
    return r.replace(/>([^<>]+)</g, (m, v) => {
      const f = szo(v, dict, hiany);
      if (f == null) return m;
      const ele = v.match(/^\s*/)[0], vege = v.match(/\s*$/)[0];
      return '>' + ele + esc(f) + vege + '<';
    });
  }).join('');
}

// Belső linkek átírása a nyelvi mappára: <a href="BASEx"> → <a href="BASE<nyelv>/x"> (assets és favicon kivételével).
// A nyelvváltó linkjei `<a hreflang=` kezdetűek, ezért kimaradnak.
export function linkek(html, base, nyelv) {
  const b = base.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  const re = new RegExp('<a href="' + b + '(?!\\.|assets/|favicon)([^"]*)"', 'g');
  return html.replace(re, (m, x) => `<a href="${base}${nyelv}/${x}"`);
}

// Magyar szövegek kigyűjtése (szótár-karbantartáshoz)
export function gyujt(html, halmaz) { forditHtml(html, {}, halmaz); }
