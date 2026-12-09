/**
 * CineBook Owner Home Page Script
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.CineBookData) return;

    var theatre = window.CineBookData.getOwnerTheatre();
    var venueNameEl = document.getElementById('owner-home-venue-name');
    var venueInlineEl = document.getElementById('owner-home-venue-inline');
    var footerVenueEl = document.getElementById('owner-footer-venue');

    if (venueNameEl) venueNameEl.textContent = theatre.name;
    if (venueInlineEl) venueInlineEl.textContent = theatre.name;
    if (footerVenueEl) footerVenueEl.textContent = theatre.name;
  });
})();
