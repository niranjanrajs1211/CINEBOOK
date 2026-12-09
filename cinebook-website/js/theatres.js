/**
 * CineBook Theatres Listing Page Script
 */
(function () {
  'use strict';

  var FACILITY_ICONS = {
    'Parking': 'local_parking',
    'Food Court': 'restaurant',
    'Wheelchair Access': 'accessible',
    'Air Conditioning': 'ac_unit',
    'Restrooms': 'wc',
    'Snack Bar': 'local_cafe'
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.CineBookData) return;

    var allTheatres = window.CineBookData.getTheatres();
    var form = document.getElementById('theatre-search-form');
    var input = document.getElementById('theatre-search-input');
    var grid = document.getElementById('theatres-grid');
    var gridSection = document.getElementById('theatres-grid-section');
    var emptyState = document.getElementById('theatres-empty-state');
    var resetBtn = document.getElementById('theatre-reset-btn');

    function createTheatreCard(theatre) {
      var article = document.createElement('article');
      article.className = 'card';

      var media = document.createElement('div');
      media.className = 'theatre-media';
      var img = document.createElement('img');
      img.src = theatre.image;
      img.alt = theatre.name;
      media.appendChild(img);

      var body = document.createElement('div');
      body.className = 'theatre-card-body';

      var top = document.createElement('div');
      top.style.display = 'flex';
      top.style.flexDirection = 'column';
      top.style.gap = '8px';

      var titleRow = document.createElement('div');
      titleRow.className = 'theatre-title-row';

      var title = document.createElement('h2');
      title.className = 'text-title-lg';
      title.textContent = theatre.name;

      var screensTag = document.createElement('span');
      screensTag.className = 'tag tabular-nums';
      screensTag.textContent = theatre.screens + ' Screens';

      titleRow.appendChild(title);
      titleRow.appendChild(screensTag);

      var locP = document.createElement('p');
      locP.className = 'theatre-location text-body-sm';
      var locIcon = document.createElement('span');
      locIcon.className = 'material-symbols-outlined text-primary';
      locIcon.style.fontSize = '16px';
      locIcon.setAttribute('aria-hidden', 'true');
      locIcon.textContent = 'location_on';
      var locText = document.createElement('span');
      locText.textContent = theatre.location;
      locP.appendChild(locIcon);
      locP.appendChild(locText);

      var facilitiesGrid = document.createElement('div');
      facilitiesGrid.className = 'facility-mini-grid';
      (theatre.facilities || []).slice(0, 4).forEach(function (facility) {
        var item = document.createElement('span');
        item.className = 'facility-mini-item text-label-md';
        var icon = document.createElement('span');
        icon.className = 'material-symbols-outlined';
        icon.style.fontSize = '15px';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = FACILITY_ICONS[facility] || 'check_circle';
        var label = document.createElement('span');
        label.textContent = facility;
        item.appendChild(icon);
        item.appendChild(label);
        facilitiesGrid.appendChild(item);
      });

      top.appendChild(titleRow);
      top.appendChild(locP);
      top.appendChild(facilitiesGrid);

      var footer = document.createElement('div');
      var link = document.createElement('a');
      link.href = 'theatre-profile.html?id=' + encodeURIComponent(theatre.id);
      link.className = 'btn btn-secondary btn-secondary-accent btn-md btn-full';
      link.textContent = 'View Theatre Profile';
      footer.appendChild(link);

      body.appendChild(top);
      body.appendChild(footer);
      article.appendChild(media);
      article.appendChild(body);
      return article;
    }

    function render() {
      var q = input ? input.value.trim().toLowerCase() : '';
      var filtered = allTheatres.filter(function (theatre) {
        var hay = (theatre.name + ' ' + theatre.location + ' ' + (theatre.address || '')).toLowerCase();
        return !q || hay.indexOf(q) !== -1;
      });

      if (grid) {
        grid.innerHTML = '';
        filtered.forEach(function (theatre) {
          grid.appendChild(createTheatreCard(theatre));
        });
      }

      if (gridSection) gridSection.classList.toggle('hidden', filtered.length === 0);
      if (emptyState) emptyState.classList.toggle('hidden', filtered.length > 0);
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        render();
      });
    }
    if (input) input.addEventListener('input', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (input) input.value = '';
        render();
      });
    }

    render();
  });
})();
