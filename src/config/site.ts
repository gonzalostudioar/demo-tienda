/**
 * Configuración central del sitio. Cada proyecto de cliente edita SOLO este archivo
 * para datos de negocio; el diseño vive en los componentes y en src/styles/theme.css.
 */
export const site = {
  name: 'Cordón',
  tagline: 'Zapatillas urbanas hechas en Buenos Aires',
  description:
    'Zapatillas urbanas, botitas y básicos streetwear diseñados y cosidos en Buenos Aires. Envío gratis desde $150.000, 6 cuotas sin interés y cambios en 30 días.',
  url: process.env.SITE_URL ?? 'https://cordon.example.com', // dominio final (sin barra al final)
  lang: 'es',
  locale: 'es_AR',
  /** Si es true, muestra la franja "Proyecto conceptual" y agrega noindex. */
  demo: true,
  fonts: {
    // Archivo (variable: ancho expandido para display + texto) y JetBrains Mono para rótulos/datos
    href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=JetBrains+Mono:wght@500&display=swap',
  },
  contact: {
    whatsapp: '5491100000000', // formato internacional sin + ni espacios
    whatsappMessage: 'Hola Cordón! Tengo una consulta sobre un producto.',
    phone: '+54 11 0000-0000',
    email: 'hola@example.com',
    address: 'Gurruchaga 1100, Villa Crespo, CABA',
    mapsUrl: '',
    hours: 'Showroom: Lun a Sáb 11 a 19 h',
  },
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  form: {
    /** 'web3forms' (gratis, requiere access key), 'formspree' (endpoint) o 'whatsapp' (abre WhatsApp con el mensaje) */
    provider: 'whatsapp' as 'web3forms' | 'formspree' | 'whatsapp',
    key: '',
  },
  /** Datos estructurados schema.org. Cambiar @type según rubro (Dentist, RealEstateAgent, Restaurant, LegalService, ...) */
  schemaType: 'Store',
  /** Reglas comerciales de la tienda (fuente única para home, carrito y fichas) */
  shop: {
    freeShippingFrom: 150000,
    shippingCost: 8900,
    installments: 6,
    returnsDays: 30,
    currency: 'ARS',
  },
};

export type Site = typeof site;

export const waLink = (msg: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
