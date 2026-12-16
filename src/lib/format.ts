/** Formato de precios es-AR (sirve en el build y en el navegador). */
const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0, minimumFractionDigits: 0 });
export const money = (n: number) => ars.format(Math.round(n)).replace(/\s/g, ' ');
export const cuota = (n: number, cuotas = 6) => money(Math.ceil(n / cuotas));
