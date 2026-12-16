/**
 * Catálogo de Cordón (fuente única). Precios en ARS, IVA incluido.
 * Fotos: Unsplash (ver CREDITOS.md), servidas desde /img. `fp` = recorte con punto focal [x, y, zoom] para vistas de detalle de la misma foto.
 */
export type Categoria = 'urbanas' | 'botitas' | 'indumentaria' | 'accesorios';
export type Tag = 'nuevo' | 'oferta' | 'mas-vendido';

export interface Foto { id: string; alt: string; fp?: [number, number, number?] }
export interface Color { name: string; hex: string; foto?: number }
export interface Producto {
  slug: string;
  name: string;
  category: Categoria;
  price: number;
  compareAt?: number;
  colors: Color[];
  sizes: string[];
  /** talles sin stock (se muestran tachados) */
  soldOutSizes?: string[];
  photos: Foto[];
  short: string;
  details: string[];
  inStock: boolean;
  tags: Tag[];
  /** fecha de ingreso (orden "Novedades") */
  added: string;
  /** orden de "Destacados" (menor = primero) */
  rank: number;
}

export const categorias: Record<Categoria, { label: string; short: string; blurb: string }> = {
  urbanas: { label: 'Calzado urbano', short: 'Urbanas', blurb: 'Zapatillas, zapatos y alpargatas de cuero, gamuza y lona para todos los días.' },
  botitas: { label: 'Botitas', short: 'Botitas', blurb: 'Caña alta en cuero y gamuza, con elástico o cordones.' },
  indumentaria: { label: 'Indumentaria', short: 'Indumentaria', blurb: 'Algodón pesado, cortes amplios.' },
  accesorios: { label: 'Accesorios', short: 'Accesorios', blurb: 'Medias, gorras y lo que completa el look.' },
};

const CALZADO = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'];
const ROPA = ['S', 'M', 'L', 'XL'];

export const productos: Producto[] = [
  {
    slug: 'cordon-01-arena',
    name: 'Cordón 01 Arena',
    category: 'urbanas',
    price: 139900,
    colors: [{ name: 'Arena', hex: '#d8b48c' }, { name: 'Blanco', hex: '#f4f4f2' }],
    sizes: CALZADO,
    soldOutSizes: ['36', '45'],
    photos: [
      { id: 'photo-1603808033176-9d134e6f2c74', alt: 'Cordón 01 Arena apoyada sobre piedras, vista lateral' },
      { id: 'photo-1603808033596-5d1fa1629eae', alt: 'Par de Cordón 01 Arena sobre piedras y ramas secas' },
      { id: 'photo-1603808033587-935942847de4', alt: 'Cordón 01 Arena de perfil sobre piedras, con el talón naranja a la vista' },
    ],
    short: 'Nuestro modelo insignia: cuero vacuno blanco con talón y puntera en gamuza arena. Suela cosida, plantilla de látex.',
    details: ['Capellada de cuero vacuno curtido en Avellaneda', 'Gamuza color arena en talón y puntera', 'Suela de goma cosida (no pegada)', 'Plantilla de látex extraíble', 'Horma normal: pedí tu talle de siempre'],
    inStock: true,
    tags: ['mas-vendido', 'nuevo'],
    added: '2026-11-28',
    rank: 1,
  },
  {
    slug: 'plaza-cuero-marron',
    name: 'Plaza Cuero Marrón',
    category: 'urbanas',
    price: 124900,
    colors: [{ name: 'Marrón', hex: '#6b3b2a' }],
    sizes: CALZADO,
    soldOutSizes: ['44'],
    photos: [
      { id: 'photo-1673201183138-e68d0b47dbe5', alt: 'Par de zapatos Plaza de cuero marrón con cordones vistos desde arriba sobre fondo claro' },
      { id: 'photo-1673201183138-e68d0b47dbe5', alt: 'Detalle de los ojalillos y las costuras de la Plaza', fp: [0.36, 0.42, 2] },
    ],
    short: 'Cuero marrón engrasado y suela de goma color miel. Se pone con jean y con traje.',
    details: ['Cuero vacuno engrasado', 'Suela de goma natural color miel', 'Costura a la vista en la capellada', 'Plantilla de látex', 'Horma normal'],
    inStock: true,
    tags: ['nuevo'],
    added: '2026-12-02',
    rank: 3,
  },
  {
    slug: 'nocturna-verde-noche',
    name: 'Nocturna Verde Noche',
    category: 'urbanas',
    price: 119900,
    compareAt: 149900,
    colors: [{ name: 'Verde noche', hex: '#2c3a35' }],
    sizes: CALZADO,
    soldOutSizes: ['37'],
    photos: [
      { id: 'photo-1726133731483-d4b8bcabeb43', alt: 'Zapatilla Nocturna de tejido verde noche con suela blanca, flotando sobre fondo gris' },
      { id: 'photo-1726133731560-7e69521c36b7', alt: 'Par de Nocturna colgadas de los cordones contra una pared gris' },
      { id: 'photo-1726133812290-1fcc8a0658a4', alt: 'Nocturna en el aire sobre fondo amarillo, con los cordones sueltos' },
    ],
    short: 'Tejido técnico que respira y suela de espuma liviana. Nuestra zapatilla para caminar la ciudad de punta a punta.',
    details: ['Capellada de tejido técnico respirable', 'Suela de espuma liviana con cámara de aire', 'Talón reforzado', 'Plantilla acolchada extraíble', 'Horma levemente grande: pedí medio número menos'],
    inStock: true,
    tags: ['oferta'],
    added: '2026-06-15',
    rank: 5,
  },
  {
    slug: 'vereda-lona-azul',
    name: 'Vereda Lona Azul',
    category: 'urbanas',
    price: 84900,
    colors: [{ name: 'Azul', hex: '#24345a' }],
    sizes: CALZADO,
    photos: [
      { id: 'photo-1496202703211-aa28e9500c30', alt: 'Zapatilla Vereda de lona azul con puntera blanca, puesta, sobre el asfalto' },
      { id: 'photo-1496202703211-aa28e9500c30', alt: 'Detalle de la puntera de goma y los ojalillos de la Vereda', fp: [0.67, 0.74, 2.2] },
    ],
    short: 'Lona de algodón 12 oz y suela vulcanizada. Liviana, lavable y lista para gastarse.',
    details: ['Lona de algodón 12 oz', 'Suela vulcanizada', 'Puntera de goma reforzada', 'Lavable a mano', 'Horma normal'],
    inStock: true,
    tags: ['mas-vendido'],
    added: '2026-04-20',
    rank: 4,
  },
  {
    slug: 'tejida-oliva',
    name: 'Tejida Oliva',
    category: 'urbanas',
    price: 94900,
    compareAt: 114900,
    colors: [{ name: 'Oliva', hex: '#6b6a4a' }],
    sizes: CALZADO,
    soldOutSizes: ['38', '39'],
    photos: [
      { id: 'photo-1631542156377-473540702434', alt: 'Par de zapatillas Tejida color oliva con suela blanca sobre fondo naranja' },
      { id: 'photo-1631542204051-7927ce32b94e', alt: 'Tejida Oliva de costado, con la suela alta blanca, sobre fondo naranja' },
    ],
    short: 'Sin cordones, de tejido elástico y suela alta. Se calza en un segundo y no aprieta en todo el día.',
    details: ['Capellada de tejido elástico', 'Talón de cuero sintético con tirador', 'Suela de espuma alta', 'Plantilla acolchada', 'Horma normal'],
    inStock: true,
    tags: ['oferta'],
    added: '2026-05-12',
    rank: 6,
  },
  {
    slug: 'siesta-yute-mostaza',
    name: 'Siesta Yute Mostaza',
    category: 'urbanas',
    price: 69900,
    compareAt: 84900,
    colors: [{ name: 'Mostaza', hex: '#c98a2b' }],
    sizes: CALZADO,
    photos: [
      { id: 'photo-1565953198075-db265882ee68', alt: 'Alpargatas Siesta de gamuza mostaza con suela de yute, sostenidas junto a un sombrero de paja' },
      { id: 'photo-1565953198075-db265882ee68', alt: 'Detalle de la gamuza calada y la suela de yute de la Siesta', fp: [0.6, 0.8, 2] },
    ],
    short: 'Alpargata de gamuza calada y suela de yute cosida a mano. Para el verano, la playa y la vereda.',
    details: ['Gamuza calada', 'Suela de yute cosida a mano', 'Base de goma antideslizante', 'Plantilla acolchada', 'Horma normal'],
    inStock: true,
    tags: ['oferta'],
    added: '2026-10-05',
    rank: 9,
  },
  {
    slug: 'siesta-yute-limon',
    name: 'Siesta Yute Limón',
    category: 'urbanas',
    price: 69900,
    colors: [{ name: 'Limón', hex: '#d9c94a' }],
    sizes: CALZADO,
    photos: [
      { id: 'photo-1559504344-33abd17324d5', alt: 'Alpargata Siesta color limón puesta, apoyada en un muro de piedra en el parque' },
      { id: 'photo-1559504344-33abd17324d5', alt: 'Detalle de la suela de yute de la Siesta Limón', fp: [0.45, 0.72, 2] },
    ],
    short: 'La Siesta en amarillo limón. Liviana, fresca y con la suela de yute de siempre.',
    details: ['Lona de algodón', 'Suela de yute cosida a mano', 'Base de goma antideslizante', 'Horma normal'],
    inStock: true,
    tags: ['nuevo'],
    added: '2026-12-08',
    rank: 7,
  },
  {
    slug: 'plaza-picada-bordo',
    name: 'Plaza Picada Bordó',
    category: 'urbanas',
    price: 129900,
    colors: [{ name: 'Bordó', hex: '#4a1f24' }],
    sizes: CALZADO,
    photos: [
      { id: 'photo-1641893843833-a006778dc00b', alt: 'Par de zapatos Plaza de cuero bordó con puntera picada sobre una superficie clara' },
      { id: 'photo-1641893843833-a006778dc00b', alt: 'Detalle del picado de la puntera de la Plaza Picada', fp: [0.7, 0.62, 2] },
    ],
    short: 'Cuero bordó granulado con picado inglés en la puntera. El zapato de los días importantes.',
    details: ['Cuero vacuno granulado', 'Picado inglés en puntera y laterales', 'Suela de goma cosida', 'Forro interno de cuero', 'Horma normal'],
    inStock: true,
    tags: [],
    added: '2026-07-01',
    rank: 8,
  },
  {
    slug: 'chelsea-gamuza-suela',
    name: 'Chelsea Gamuza Suela',
    category: 'botitas',
    price: 154900,
    colors: [{ name: 'Suela', hex: '#b5652d' }],
    sizes: CALZADO,
    soldOutSizes: ['40'],
    photos: [
      { id: 'photo-1608629601270-a0007becead3', alt: 'Par de botitas Chelsea de gamuza color suela con elástico marrón sobre tela azul' },
      { id: 'photo-1608629601270-a0007becead3', alt: 'Detalle del elástico lateral y la gamuza de la Chelsea', fp: [0.35, 0.4, 2] },
    ],
    short: 'La botita que va con todo: gamuza color suela, elástico lateral y suela de crepé.',
    details: ['Gamuza vacuna', 'Elástico lateral reforzado', 'Suela de crepé cosida', 'Tirador en el talón', 'Horma normal'],
    inStock: true,
    tags: ['mas-vendido'],
    added: '2026-03-18',
    rank: 10,
  },
  {
    slug: 'chelsea-cuero-habano',
    name: 'Chelsea Cuero Habano',
    category: 'botitas',
    price: 164900,
    colors: [{ name: 'Habano', hex: '#5a2f1d' }],
    sizes: CALZADO,
    photos: [
      { id: 'photo-1777987601677-3059be0e1388', alt: 'Par de botitas Chelsea de cuero habano en el aire sobre fondo gris' },
      { id: 'photo-1777987601423-f350ac29b3e9', alt: 'Chelsea Cuero Habano apoyadas sobre una tabla de madera' },
    ],
    short: 'Cuero habano lustrado a mano y suela de cuero con taco de goma. Mejora con cada lustrada.',
    details: ['Cuero vacuno lustrado a mano', 'Elástico lateral', 'Suela de cuero con taco de goma', 'Forro interno de cuero', 'Horma normal'],
    inStock: true,
    tags: ['nuevo'],
    added: '2026-12-10',
    rank: 11,
  },
  {
    slug: 'borcego-picado',
    name: 'Borceguí Picado',
    category: 'botitas',
    price: 169900,
    colors: [{ name: 'Suela', hex: '#a0602e' }],
    sizes: CALZADO,
    soldOutSizes: CALZADO,
    photos: [
      { id: 'photo-1534233650908-b471f2350922', alt: 'Par de borceguíes de cuero color suela con picado inglés sobre un piso de madera' },
      { id: 'photo-1534233650908-b471f2350922', alt: 'Detalle del picado y los cordones del Borceguí', fp: [0.6, 0.55, 2] },
    ],
    short: 'Edición limitada de 120 pares. Se agotó en cuatro días; estamos cosiendo la segunda tanda.',
    details: ['Cuero vacuno envejecido a mano', 'Picado inglés en puntera', 'Suela de cuero cosida', 'Edición limitada numerada'],
    inStock: false,
    tags: [],
    added: '2026-11-01',
    rank: 12,
  },
  {
    slug: 'buzo-canguro-pesado',
    name: 'Buzo Canguro Pesado',
    category: 'indumentaria',
    price: 84900,
    colors: [{ name: 'Hueso', hex: '#e9e7e2' }],
    sizes: ROPA,
    soldOutSizes: ['S'],
    photos: [
      { id: 'photo-1688111421205-a0a85415b224', alt: 'Persona con el buzo canguro color hueso puesto, al aire libre' },
      { id: 'photo-1738486260590-23c954cf29b8', alt: 'Persona caminando con el buzo canguro claro puesto' },
    ],
    short: 'Frisa de algodón de 400 g, capucha doble y bolsillo canguro. Corte amplio, hombro caído.',
    details: ['Frisa 100% algodón, 400 g/m²', 'Capucha forrada doble', 'Puños y cintura de rib', 'Corte oversize: si dudás, pedí tu talle'],
    inStock: true,
    tags: ['nuevo'],
    added: '2026-11-15',
    rank: 13,
  },
  {
    slug: 'remera-pesada',
    name: 'Remera Pesada',
    category: 'indumentaria',
    price: 32900,
    colors: [{ name: 'Negro', hex: '#111111', foto: 0 }, { name: 'Blanco', hex: '#f4f4f2', foto: 1 }],
    sizes: ROPA,
    photos: [
      { id: 'photo-1610502778270-c5c6f4c7d575', alt: 'Remeras pesadas negras colgadas en percheros de madera' },
      { id: 'photo-1651761179569-4ba2aa054997', alt: 'Remera pesada blanca extendida sobre fondo blanco' },
      { id: 'photo-1581655353564-df123a1eb820', alt: 'Remera pesada blanca colgada en una pared de cemento' },
    ],
    short: 'Jersey de 240 g que no se deforma. Cuello de rib angosto y caída recta.',
    details: ['Jersey peinado 100% algodón, 240 g/m²', 'Cuello de rib 1,5 cm', 'Pre-lavada: no encoge', 'Corte recto'],
    inStock: true,
    tags: ['mas-vendido'],
    added: '2026-08-20',
    rank: 14,
  },
  {
    slug: 'gorra-gabardina',
    name: 'Gorra Gabardina',
    category: 'accesorios',
    price: 26900,
    colors: [{ name: 'Negro', hex: '#111111', foto: 0 }, { name: 'Mostaza', hex: '#e8a317', foto: 1 }],
    sizes: ['Único'],
    photos: [
      { id: 'photo-1737666636073-f15d9762cf83', alt: 'Gorra de gabardina negra apoyada en el marco de una ventana' },
      { id: 'photo-1645266729222-17cd32e06fd0', alt: 'Gorra de gabardina mostaza sobre fondo blanco' },
    ],
    short: 'Gabardina de algodón, visera firme y cierre regulable. Lisa, sin logos a la vista.',
    details: ['Gabardina de algodón', 'Visera con refuerzo', 'Regulable atrás', 'Talle único'],
    inStock: true,
    tags: [],
    added: '2026-09-25',
    rank: 15,
  },
  {
    slug: 'medias-pack-x3',
    name: 'Medias Pack x3',
    category: 'accesorios',
    price: 17900,
    compareAt: 22900,
    colors: [{ name: 'Mix color', hex: '#a24fc0' }],
    sizes: ['35-39', '40-45'],
    photos: [
      { id: 'photo-1615486364462-ef6363adbc18', alt: 'Medias de algodón de colores sobre fondo blanco' },
      { id: 'photo-1633950646153-0ba646405a6d', alt: 'Par de medias rayadas de colores sobre un piso de madera al sol' },
    ],
    short: 'Tres pares de algodón peinado con puño de rib. Lisos y rayados: uno para cada humor.',
    details: ['80% algodón peinado, 18% poliamida, 2% elastano', 'Puño de rib que no aprieta', 'Talón reforzado', 'Pack de 3 pares'],
    inStock: true,
    tags: ['oferta'],
    added: '2026-10-30',
    rank: 16,
  },
  {
    slug: 'medias-rayadas-largas',
    name: 'Medias Rayadas Largas',
    category: 'accesorios',
    price: 9900,
    colors: [{ name: 'Multicolor', hex: '#e0457b' }],
    sizes: ['35-39', '40-45'],
    photos: [
      { id: 'photo-1580973757787-e22cdecb9cd5', alt: 'Medias largas con rayas de colores y puntera negra sobre fondo blanco' },
      { id: 'photo-1580973757787-e22cdecb9cd5', alt: 'Detalle del tejido rayado de las Medias Rayadas', fp: [0.35, 0.6, 2] },
    ],
    short: 'Caña alta, rayas de todos los colores y puntera reforzada. Para que se vean debajo del pantalón.',
    details: ['80% algodón peinado, 18% poliamida, 2% elastano', 'Caña alta', 'Puntera y talón reforzados', 'Un par'],
    inStock: true,
    tags: ['nuevo'],
    added: '2026-12-12',
    rank: 2,
  },
];

export const bySlug = (slug: string) => productos.find((p) => p.slug === slug);
export const discount = (p: Producto) => (p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0);
export const allSizes = [...CALZADO, ...ROPA, '35-39', '40-45', 'Único'];
export const allColors = (() => {
  const m = new Map<string, string>();
  productos.forEach((p) => p.colors.forEach((c) => { if (!m.has(c.name)) m.set(c.name, c.hex); }));
  return [...m].map(([name, hex]) => ({ name, hex }));
})();
export const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Reseñas (ficticias, la franja de demo lo aclara) */
export const resenas = [
  { name: 'Martina G.', city: 'Palermo, CABA', product: 'Cordón 01 Arena', stars: 5, text: 'Pedí el 38 de siempre y me quedaron perfectas. El cuero se ablandó en una semana y la suela cosida se nota: no es la típica zapatilla que a los tres meses se despega.' },
  { name: 'Joaquín R.', city: 'Rosario', product: 'Vereda Lona Azul', stars: 5, text: 'Las uso para patinar y aguantaron mucho más que las que compraba antes. Llegaron a Rosario en dos días hábiles con el seguimiento por WhatsApp.' },
  { name: 'Sofía L.', city: 'La Plata', product: 'Buzo Canguro Pesado', stars: 4, text: 'El buzo es pesadísimo, del bueno. Me lo cambiaron de M a L sin vueltas: lo llevé al showroom y salí con el otro en cinco minutos.' },
  { name: 'Tomás B.', city: 'Córdoba', product: 'Chelsea Gamuza Suela', stars: 5, text: 'Tercer par que compro. Las 6 cuotas sin interés ayudan y la gamuza no se marca en el quiebre como otras.' },
  { name: 'Valentina P.', city: 'Mar del Plata', product: 'Plaza Cuero Marrón', stars: 5, text: 'El cuero marrón es hermoso en persona. Me hicieron una guía de talles por WhatsApp con una foto de mi plantilla y acertaron.' },
];
