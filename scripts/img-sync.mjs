/**
 * Autoaloja las fotos de la demo: recorre dist/ (después de `astro build`), detecta las variantes /img/*.webp
 * que usa el sitio, descarga las que falten desde la CDN de Unsplash (fotos con Licencia de Unsplash, ver CREDITOS.md)
 * a public/img y las copia a dist/img. Borra de public/img las variantes que ya no se usan.
 * Uso: npx astro build && node scripts/img-sync.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const dist = path.join(root, 'dist');
const pub = path.join(root, 'public', 'img');
const RE = /\/img\/([0-9]+-[0-9a-f]+)-(\d+)(?:x(\d+))?-q(\d+)(?:-c([a-z]+))?(?:-fp([0-9._]+))?\.webp/g;

if (!fs.existsSync(dist)) { console.error('Falta dist/: corré `npx astro build` primero.'); process.exit(1); }
fs.mkdirSync(pub, { recursive: true });

const used = new Map();
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|js|json|xml|css|txt|webmanifest)$/.test(e.name)) {
      for (const m of fs.readFileSync(p, 'utf8').matchAll(RE)) used.set(m[0].slice(5), m);
    }
  }
};
walk(dist);

const source = (m) => {
  const [, id, w, h, q, crop, fp] = m;
  const p = new URLSearchParams({ fm: 'webp', fit: 'crop', w, q });
  if (h) p.set('h', h);
  if (crop) p.set('crop', crop);
  if (fp) {
    const [x, y, z] = fp.split('_');
    p.set('crop', 'focalpoint'); p.set('fp-x', x); p.set('fp-y', y);
    if (z) p.set('fp-z', z);
  }
  return `https://images.unsplash.com/photo-${id}?${p}`;
};

const missing = [...used].filter(([f]) => !fs.existsSync(path.join(pub, f)));
let done = 0;
const worker = async () => {
  while (missing.length) {
    const [f, m] = missing.shift();
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(source(m));
        if (!r.ok) throw new Error(`${r.status} ${source(m)}`);
        fs.writeFileSync(path.join(pub, f), Buffer.from(await r.arrayBuffer()));
        done++;
        break;
      } catch (e) { if (i === 2) { console.error('No se pudo descargar', f, e.message); process.exitCode = 1; } }
    }
  }
};
await Promise.all(Array.from({ length: 8 }, worker));

let removed = 0;
for (const f of fs.readdirSync(pub)) if (f.endsWith('.webp') && !used.has(f)) { fs.rmSync(path.join(pub, f)); removed++; }

fs.mkdirSync(path.join(dist, 'img'), { recursive: true });
let bytes = 0;
for (const f of used.keys()) {
  const s = path.join(pub, f);
  if (!fs.existsSync(s)) continue;
  fs.copyFileSync(s, path.join(dist, 'img', f));
  bytes += fs.statSync(s).size;
}
for (const f of fs.readdirSync(path.join(dist, 'img'))) if (f.endsWith('.webp') && !used.has(f)) fs.rmSync(path.join(dist, 'img', f));
const ids = new Set([...used.values()].map((m) => m[1]));
console.log(`img-sync: ${used.size} variantes de ${ids.size} fotos · ${done} descargadas · ${removed} borradas · ${(bytes / 1048576).toFixed(1)} MB`);
