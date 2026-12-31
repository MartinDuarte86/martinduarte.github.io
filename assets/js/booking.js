/*
 * booking.js — Agenda de reuniones.
 *
 * Todo botón "Agendar reunión" abre Calendly directo, sin formulario previo.
 * Expone en window: openBooking().
 */
(function () {
  'use strict';

  var CALENDLY_URL = 'https://calendly.com/martynduarte/sample-30min';

  window.openBooking = function () {
    window.location.href = CALENDLY_URL;
  };
})();
