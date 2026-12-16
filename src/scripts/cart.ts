/**
 * Carrito en localStorage. Cada línea guarda una "foto" del producto al momento de agregarlo
 * (nombre, precio, imagen, url) para no tener que mandar el catálogo entero al navegador.
 * Emite `cart:change` en window cada vez que cambia y sincroniza entre pestañas (evento storage).
 */
export interface Line {
  key: string; // slug|color|talle
  slug: string;
  name: string;
  price: number;
  img: string;
  href: string;
  color?: string;
  size?: string;
  qty: number;
}

const KEY = 'cordon-cart-v1';
export const MAX_QTY = 10;

export function read(): Line[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => l && l.key && l.qty > 0) : [];
  } catch {
    return [];
  }
}

function write(lines: Line[]) {
  try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* modo privado: el carrito vive solo en memoria */ }
  window.dispatchEvent(new CustomEvent('cart:change', { detail: lines }));
}

export const count = (lines = read()) => lines.reduce((a, l) => a + l.qty, 0);
export const subtotal = (lines = read()) => lines.reduce((a, l) => a + l.qty * l.price, 0);

export function add(item: Omit<Line, 'key' | 'qty'>, qty = 1): Line {
  const lines = read();
  const key = [item.slug, item.color ?? '', item.size ?? ''].join('|');
  const found = lines.find((l) => l.key === key);
  if (found) found.qty = Math.min(MAX_QTY, found.qty + qty);
  else lines.push({ ...item, key, qty: Math.min(MAX_QTY, qty) });
  write(lines);
  return lines.find((l) => l.key === key)!;
}

export function setQty(key: string, qty: number) {
  const lines = read();
  const l = lines.find((x) => x.key === key);
  if (!l) return;
  l.qty = Math.max(0, Math.min(MAX_QTY, qty));
  write(lines.filter((x) => x.qty > 0));
}

export const remove = (key: string) => write(read().filter((l) => l.key !== key));
export const clear = () => write([]);

/** Mensaje accesible: escribe en la región aria-live global del layout. */
export function announce(msg: string) {
  const live = document.getElementById('live-region');
  if (!live) return;
  live.textContent = '';
  // pequeño retardo para que los lectores de pantalla detecten el cambio aunque el texto se repita
  window.setTimeout(() => { live.textContent = msg; }, 60);
}

export function onChange(fn: (lines: Line[]) => void) {
  window.addEventListener('cart:change', () => fn(read()));
  window.addEventListener('storage', (e) => { if (e.key === KEY) fn(read()); });
}

export const openCart = (opener?: HTMLElement | null) =>
  window.dispatchEvent(new CustomEvent('cart:open', { detail: { opener: opener ?? null } }));
