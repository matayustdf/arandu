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
  whatsapp: "5491123456789",
  // Versión legible para mostrar en pantalla.
  phoneDisplay: "+54 9 11 2345-6789",

  email: "hola@aranduwellness.com",

  address: "Av. del Libertador 1420, Piso 2, Palermo, CABA",
  city: "Buenos Aires",

  // [PENDIENTE] Reemplazar por las URLs reales de las redes del negocio.
  instagram: "",
  facebook: "",

  // [PENDIENTE] Reemplazar por el enlace real de Google Maps del local.
  mapsUrl: "https://maps.google.com",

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
