/**
 * data/specialists.js
 * -----------------------------------------------------------------------
 * Profesionales por categoría de servicio, usados en el paso 1 del
 * wizard de turnos (select "Profesional"). Se filtran según la
 * categoría elegida.
 *
 * IMPORTANTE (CLAUDE.md, sección 28): no inventar profesionales reales.
 * Las entradas marcadas [PENDIENTE] son placeholders a reemplazar
 * cuando se confirme el nombre real del segundo profesional de cada
 * categoría. Reemplazar "name" y quitar el prefijo una vez confirmado.
 * -----------------------------------------------------------------------
 */

const SPECIALISTS = {
  pilates: [
    { id: "laura", name: "Laura Gómez" },
    { id: "pilates-2", name: "[PENDIENTE] Segundo profesional de Pilates" }
  ],
  masajes: [
    { id: "carlos", name: "Carlos Mendieta" },
    { id: "masajes-2", name: "[PENDIENTE] Segundo profesional de Masajes" }
  ],
  manos: [
    { id: "sofia", name: "Sofía Rossi" },
    { id: "manos-2", name: "[PENDIENTE] Segundo profesional de Manos" }
  ]
};
