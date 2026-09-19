/**
 * data/specialists.js
 * -----------------------------------------------------------------------
 * Profesionales por categoría de servicio, usados en el paso 1 del
 * wizard de turnos (select "Profesional"). Se filtran según la
 * categoría elegida.
 *
 * IMPORTANTE (CLAUDE.md, sección 28): no inventar profesionales reales.
 * Solo se publican profesionales con nombre confirmado. Para sumar otra
 * persona, agregar una entrada cuando el negocio confirme sus datos.
 * -----------------------------------------------------------------------
 */

const SPECIALISTS = {
  pilates: [
    { id: "laura", name: "Laura Gómez" }
  ],
  masajes: [
    { id: "carlos", name: "Carlos Mendieta" }
  ],
  manos: [
    { id: "sofia", name: "Sofía Rossi" }
  ]
};
