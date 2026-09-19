/**
 * data/services.js
 * -----------------------------------------------------------------------
 * Estructura de datos de servicios (CLAUDE.md, sección 21).
 *
 * SERVICE_CATEGORIES: las tres áreas principales del centro, usadas para
 * poblar las tarjetas de la sección "Servicios" (nombre, descripción, CTA)
 * y como fuente del nombre de "Servicio" en el resumen de turno / WhatsApp.
 * Agregar un cuarto servicio en el futuro (ej. "Tratamientos faciales")
 * debería requerir solo una nueva entrada acá + su tarjeta en el HTML.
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
    description: "Libera tensiones acumuladas y restaura tu flujo energético natural. Próximamente ofreceremos técnicas manuales orientadas al alivio muscular profundo, relajación mental y drenaje linfático.",
    ctaLabel: "Reservar sesión →"
  },
  {
    id: "manos",
    name: "Estética de Manos",
    category: "beauty",
    description: "Cuidado y embellecimiento premium de tus manos. Próximamente sumaremos productos y técnicas de cuidado para asegurar el brillo, durabilidad y salud de tus uñas.",
    ctaLabel: "Reservar turno →"
  }
];
