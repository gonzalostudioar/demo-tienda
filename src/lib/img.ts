/**
 * Imágenes autoalojadas de la demo (sin enlaces a servidores externos).
 * Las fotos provienen de Unsplash (Licencia de Unsplash, uso comercial permitido); créditos en CREDITOS.md.
 * Cada variante (ancho, recorte, calidad) es un archivo WebP en /public/img cuyo nombre describe el recorte:
 *   /img/<id>-<ancho>[x<alto>]-q<calidad>[-c<modo>][-fp<x>_<y>[_<zoom>]].webp
 * `node scripts/img-sync.mjs` (después de `astro build`) descarga las variantes que falten y borra las que ya no se usan.
 * Uso: unsplash('photo-1600585154340-be6161a56a0c', { w: 1200, ratio: 16/9 })
 * `fp: [x, y, zoom]` recorta con punto focal (vistas de detalle); `fpY` atajo de punto focal vertical; `crop`: 'bottom', 'entropy'…
 * `widths` fija los anchos del srcset (por defecto 480–1920 hasta 1,6× w).
 */
export function unsplash(
  id: string,
  opts: { w?: number; ratio?: number; q?: number; crop?: string; fpY?: number; fp?: [number, number, number?]; widths?: number[] } = {}
) {
  const { w = 1200, ratio, q = 70, crop } = opts;
  const fp = opts.fp ?? (opts.fpY !== undefined ? ([0.5, opts.fpY] as [number, number]) : undefined);
  const key = id.replace(/^photo-/, '');
  const url = (width: number) => {
    const h = ratio ? `x${Math.round(width / ratio)}` : '';
    const c = crop && !fp ? `-c${crop}` : '';
    const f = fp ? `-fp${fp.filter((n) => n !== undefined).join('_')}` : '';
    return `/img/${key}-${width}${h}-q${q}${c}${f}.webp`;
  };
  const widths = opts.widths ?? [480, 768, 1080, 1440, 1920].filter((x) => x <= w * 1.6);
  return {
    src: url(w),
    srcset: widths.map((x) => `${url(x)} ${x}w`).join(', '),
    width: w,
    height: ratio ? Math.round(w / ratio) : undefined,
    url,
  };
}
