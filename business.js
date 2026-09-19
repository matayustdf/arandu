/**
 * data/business.js
 * -----------------------------------------------------------------------
 * Configuración centralizada del negocio (CLAUDE.md, sección 20).
 * Modificar los valores acá actualiza el nombre, contacto y redes
 * en todo el sitio: header, footer, sección de contacto y los mensajes
 * de WhatsApp generados por el wizard de reservas.
 *
 * IMPORTANTE: no repetir estos valores manualmente en otros archivos.
 * -----------------------------------------------------------------------
 */

const BUSINESS = {
  name: "Arandú",
  tagline: "Pilates & Bienestar",
  legalName: "Arandú Centro de Bienestar",

  // Solo dígitos, con código de país, sin "+", espacios ni guiones.
  whatsapp: "5493764893890",
  // Versión legible para mostrar en pantalla.
  phoneDisplay: "+54 9 3764 893890",

  email: "Bienestar.arandu@gmail.com",

  address: "Calle Las Calandrias 5814, B° Itaembé Guazú, Posadas, Misiones",
  city: "Posadas, Misiones",

  // [PENDIENTE] Reemplazar por las URLs reales de las redes del negocio.
  instagram: "",
  facebook: "",

  // Ubicación del local en Google Maps.
  mapsUrl: "https://www.google.com/maps?q=-27.4028582,-55.9843318",

  hours: {
    weekdays: "08:00 - 21:00 hs",
    saturday: "09:00 - 14:00 hs"
  }
};

/**
 * Genera un link de WhatsApp (wa.me) con un mensaje de texto prellenado.
 * @param {string} message - Texto plano (sin codificar).
 * @returns {string} URL lista para usar en un href.
 */
function buildWhatsappLink(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodedMessage}`;
}
