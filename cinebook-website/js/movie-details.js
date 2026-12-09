/**
 * CineBook Movie Details Page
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

    var params = new URLSearchParams(window.location.search);
    var movieId = params.get('id');
    var movies = window.CineBookData.getMovies();
    var movie = movies.find(function (item) { return item.id === movieId; });
    var content = document.getElementById('movie-details-content');
    var notFound = document.getElementById('movie-not-found');

    if (!movie) {
      notFound.classList.remove('hidden');
      return;
    }

    content.classList.remove('hidden');

    function formatReleaseDate(value) {
      var date = new Date(value + 'T00:00:00');
      if (Number.isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(date);
    }

    function renderMovie() {
      document.title = movie.title + ' — CineBook';
      var poster = document.getElementById('movie-poster');
      poster.src = movie.poster;
      poster.alt = movie.title + ' poster';
      document.getElementById('movie-title').textContent = movie.title;
      document.getElementById('movie-genre').textContent = movie.genre;
      document.getElementById('movie-language').textContent = movie.language;
      document.getElementById('movie-duration').textContent = movie.duration;
      document.getElementById('movie-release-date').textContent = 'Released ' + formatReleaseDate(movie.releaseDate);
      document.getElementById('movie-status').textContent = movie.status === 'upcoming' ? 'Coming Soon' : 'Now Showing';
      document.getElementById('movie-synopsis').textContent = movie.synopsis;
      document.getElementById('cast-count').textContent = movie.cast.length + (movie.cast.length === 1 ? ' CREDIT' : ' CREDITS');
      document.getElementById('trailer-length').textContent = 'TRAILER · ' + movie.trailerLength;
      document.getElementById('trailer-player-length').textContent = movie.trailerLength;
      document.getElementById('trailer-title').textContent = movie.title + ' – Official Trailer';
      document.getElementById('trailer-play-btn').setAttribute('aria-label', 'Show the demo trailer message for ' + movie.title);
    }

    function renderCast() {
      var castGrid = document.getElementById('movie-cast');
      castGrid.innerHTML = '';
      movie.cast.forEach(function (credit) {
        var item = document.createElement('article');
        item.className = 'movie-cast-credit';

        var initials = credit.name.split(/\s+/).map(function (part) {
          return part.charAt(0);
        }).slice(0, 2).join('').toUpperCase();
        var avatar = document.createElement('span');
        avatar.className = 'movie-cast-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = initials;

        var name = document.createElement('h3');
        name.className = 'text-title-md';
        name.textContent = credit.name;

        var role = document.createElement('p');
        role.className = 'text-body-sm text-muted';
        role.textContent = credit.role;

        item.appendChild(avatar);
        item.appendChild(name);
        item.appendChild(role);
        castGrid.appendChild(item);
      });
    }

    function createTheatreCard(theatre) {
      var article = document.createElement('article');
      article.className = 'card';

      var media = document.createElement('div');
      media.className = 'theatre-media';
      var image = document.createElement('img');
      image.src = theatre.image;
      image.alt = theatre.name + ' theatre';
      media.appendChild(image);

      var body = document.createElement('div');
      body.className = 'theatre-card-body';
      var top = document.createElement('div');

      var titleRow = document.createElement('div');
      titleRow.className = 'theatre-title-row';
      var title = document.createElement('h3');
      title.className = 'text-title-lg';
      title.textContent = theatre.name;
      var screens = document.createElement('span');
      screens.className = 'tag tabular-nums';
      screens.textContent = theatre.screens + (theatre.screens === 1 ? ' Screen' : ' Screens');
      titleRow.appendChild(title);
      titleRow.appendChild(screens);

      var location = document.createElement('p');
      location.className = 'theatre-location text-body-sm';
      var pin = document.createElement('span');
      pin.className = 'material-symbols-outlined text-primary';
      pin.setAttribute('aria-hidden', 'true');
      pin.textContent = 'location_on';
      var locationText = document.createElement('span');
      locationText.textContent = theatre.location;
      location.appendChild(pin);
      location.appendChild(locationText);

      var facilities = document.createElement('div');
      facilities.className = 'facility-mini-grid';
      (theatre.facilities || []).slice(0, 4).forEach(function (facility) {
        var item = document.createElement('span');
        item.className = 'facility-mini-item text-label-md';
        var icon = document.createElement('span');
        icon.className = 'material-symbols-outlined';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = FACILITY_ICONS[facility] || 'check_circle';
        var label = document.createElement('span');
        label.textContent = facility;
        item.appendChild(icon);
        item.appendChild(label);
        facilities.appendChild(item);
      });
      top.appendChild(titleRow);
      top.appendChild(location);
      top.appendChild(facilities);

      var profileLink = document.createElement('a');
      profileLink.href = 'theatre-profile.html?id=' + encodeURIComponent(theatre.id);
      profileLink.className = 'btn btn-secondary btn-md btn-full';
      profileLink.textContent = 'View Theatre Profile';

      body.appendChild(top);
      body.appendChild(profileLink);
      article.appendChild(media);
      article.appendChild(body);
      return article;
    }

    function renderTheatres() {
      var theatres = window.CineBookData.getTheatres();
      var movieTheatreIds = Array.isArray(movie.theatreIds) ? movie.theatreIds : [];
      var matching = theatres.filter(function (theatre) {
        return movieTheatreIds.indexOf(theatre.id) !== -1;
      });
      var grid = document.getElementById('movie-theatres');
      grid.innerHTML = '';
      matching.forEach(function (theatre) {
        grid.appendChild(createTheatreCard(theatre));
      });
      document.getElementById('no-theatres-message').classList.toggle('hidden', matching.length > 0);
    }

    function createMoreMovieCard(item) {
      var card = document.createElement('a');
      card.className = 'card card-interactive';
      card.href = 'movie-details.html?id=' + encodeURIComponent(item.id);

      var posterWrap = document.createElement('div');
      posterWrap.className = 'movie-poster-wrap';
      var image = document.createElement('img');
      image.src = item.poster;
      image.alt = item.title + ' poster';
      posterWrap.appendChild(image);

      var body = document.createElement('div');
      body.className = 'movie-card-body';
      var title = document.createElement('h3');
      title.className = 'text-title-md card-title';
      title.textContent = item.title;
      var meta = document.createElement('div');
      meta.className = 'movie-meta-row';
      var tags = document.createElement('div');
      tags.className = 'movie-tags';
      var genre = document.createElement('span');
      genre.className = 'tag';
      genre.textContent = item.genre;
      var language = document.createElement('span');
      language.className = 'tag tag-outline';
      language.textContent = item.language;
      var duration = document.createElement('span');
      duration.className = 'text-label-md text-muted tabular-nums';
      duration.textContent = item.duration;
      tags.appendChild(genre);
      tags.appendChild(language);
      meta.appendChild(tags);
      meta.appendChild(duration);
      body.appendChild(title);
      body.appendChild(meta);
      card.appendChild(posterWrap);
      card.appendChild(body);
      return card;
    }

    function renderMoreMovies() {
      var recommendations = movies.filter(function (item) {
        return item.id !== movie.id && item.status === 'now-showing';
      }).slice(0, 4);
      var grid = document.getElementById('more-movies-grid');
      grid.innerHTML = '';
      recommendations.forEach(function (item) {
        grid.appendChild(createMoreMovieCard(item));
      });
    }

    renderMovie();
    renderCast();
    renderTheatres();
    renderMoreMovies();

    document.getElementById('trailer-play-btn').addEventListener('click', function () {
      window.CineBookCommon.showToast('Trailer preview is a demo; no video is available.', 'info');
    });
  });
})();
