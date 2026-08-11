/**
 * data/services.js
 * -----------------------------------------------------------------------
 * Estructura de datos de servicios (CLAUDE.md, sección 21).
 *
 * SERVICE_CATEGORIES: las tres áreas principales del centro, usadas para
 * poblar las tarjetas de la sección "Servicios" (nombre, descripción, CTA).
 * Agregar un cuarto servicio en el futuro (ej. "Tratamientos faciales")
 * debería requerir solo una nueva entrada acá + su tarjeta en el HTML.
 *
 * BOOKING_SERVICES: las sub-opciones reservables dentro de cada categoría,
 * usadas para poblar el <select> del paso 1 del wizard de turnos.
 * -----------------------------------------------------------------------
 */

const SERVICE_CATEGORIES = [
  {
    id: "pilates",
    name: "Estudio de Pilates",
    category: "movement",
    description: "Sesiones diseñadas para mejorar la postura, flexibilidad y fuerza muscular. Utilizamos camas Reformer y elementos de piso (Mat) con un enfoque terapéutico y personalizado.",
    ctaLabel: "Reservar clase →"
  },
  {
    id: "masajes",
    name: "Masajes Terapéuticos",
    category: "wellness",
    description: "Libera tensiones acumuladas y restaura tu flujo energético natural. Ofrecemos técnicas manuales orientadas al alivio muscular profundo, relajación mental y drenaje linfático.",
    ctaLabel: "Reservar sesión →"
  },
  {
    id: "manos",
    name: "Estética de Manos",
    category: "beauty",
    description: "Cuidado y embellecimiento premium de tus manos. Empleamos productos hipoalergénicos de alta gama y técnicas avanzadas para asegurar el brillo, durabilidad y salud de tus uñas.",
    ctaLabel: "Reservar turno →"
  }
];

const BOOKING_SERVICES = {
  pilates: [
    { id: "pilates-reformer", name: "Pilates Reformer (Grupos Reducidos)" },
    { id: "pilates-mat", name: "Pilates Mat & Terapéutico" },
    { id: "rehabilitacion", name: "Rehabilitación Postural" }
  ],
  masajes: [
    { id: "masaje-descontracturante", name: "Masaje Descontracturante (50 min)" },
    { id: "masaje-relajante", name: "Masaje Relajante & Aromaterapia (60 min)" },
    { id: "drenaje-linfatico", name: "Drenaje Linfático Manual (60 min)" }
  ],
  manos: [
    { id: "manicuria-rusa", name: "Manicuría Rusa & Limpieza" },
    { id: "kapping-gel", name: "Esmaltado Semipermanente + Kapping" },
    { id: "nail-art", name: "Nail Art Personalizado" }
  ]
};
