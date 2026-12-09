/**
 * CineBook Movies Catalog Page Script
 * Handles live search, genre/language dropdowns, category chips,
 * URL query parameter initialization (?search=&genre=), and empty states.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.CineBookData) return;

    var allMovies = window.CineBookData.getMovies();
    var searchInput = document.getElementById('movies-search-input');
    var genreSelect = document.getElementById('genre-select');
    var langSelect = document.getElementById('language-select');
    var clearBtn = document.getElementById('clear-filters-btn');
    var emptyResetBtn = document.getElementById('empty-reset-btn');
    var chips = document.querySelectorAll('.movies-genre-chip');

    var nowSection = document.getElementById('now-showing-section');
    var soonSection = document.getElementById('coming-soon-section');
    var nowGrid = document.getElementById('now-showing-grid');
    var soonGrid = document.getElementById('coming-soon-grid');
    var nowCount = document.getElementById('now-showing-count');
    var soonCount = document.getElementById('coming-soon-count');
    var emptyState = document.getElementById('movies-empty-state');

    /**
     * Reads ?search= and ?genre= from the current URL query string.
     * Matches genre case-insensitively against available dropdown options.
     */
    function readUrlFilters() {
      var params = new URLSearchParams(window.location.search || '');
      var urlSearch = (params.get('search') || '').trim();
      var urlGenreRaw = (params.get('genre') || '').trim();
      var matchedGenre = 'All';

      if (urlGenreRaw && genreSelect) {
        Array.prototype.some.call(genreSelect.options, function (opt) {
          if (opt.value.toLowerCase() === urlGenreRaw.toLowerCase()) {
            matchedGenre = opt.value;
            return true;
          }
          return false;
        });
      }

      return {
        search: urlSearch,
        genre: matchedGenre
      };
    }

    /**
     * Collects the active search text, genre, and language from the filter bar.
     */
    function getActiveFilters() {
      return {
        query: searchInput ? searchInput.value.trim().toLowerCase() : '',
        genre: genreSelect ? genreSelect.value : 'All',
        language: langSelect ? langSelect.value : 'All'
      };
    }

    /**
     * Filters the movie catalog by search query, genre, and language together.
     */
    function filterMovies(movies, filters) {
      return movies.filter(function (movie) {
        var matchesQuery = !filters.query || movie.title.toLowerCase().indexOf(filters.query) !== -1;
        var matchesGenre = filters.genre === 'All' || movie.genre === filters.genre;
        var matchesLang = filters.language === 'All' || movie.language === filters.language;
        return matchesQuery && matchesGenre && matchesLang;
      });
    }

    /**
     * Synchronizes active styling and aria-pressed state across genre chips.
     */
    function syncGenreChips(selectedGenre) {
      chips.forEach(function (chip) {
        var isSelected = chip.getAttribute('data-genre') === selectedGenre;
        chip.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        chip.classList.toggle('is-active', isSelected);
      });
    }

    /**
     * Builds a semantic movie card element (no booking CTA buttons).
     * Upcoming movies include a Coming Soon badge and release-month ribbon.
     */
    function createMovieCard(movie) {
      var card = document.createElement('a');
      card.className = 'card card-interactive';
      card.href = 'movie-details.html?id=' + encodeURIComponent(movie.id);

      var posterWrap = document.createElement('div');
      posterWrap.className = 'movie-poster-wrap';

      var img = document.createElement('img');
      img.src = movie.poster;
      img.alt = movie.title + ' poster';
      posterWrap.appendChild(img);

      if (movie.status === 'upcoming') {
        var statusBadge = document.createElement('span');
        statusBadge.className = 'badge badge-dark movie-badge-top';
        statusBadge.textContent = 'Coming Soon';
        posterWrap.appendChild(statusBadge);

        if (movie.releaseMonth) {
          var ribbon = document.createElement('span');
          ribbon.className = 'release-ribbon';
          ribbon.textContent = movie.releaseMonth;
          posterWrap.appendChild(ribbon);
        }
      }

      var body = document.createElement('div');
      body.className = 'movie-card-body';

      var title = document.createElement('h3');
      title.className = 'text-title-md card-title';
      title.textContent = movie.title;

      var metaRow = document.createElement('div');
      metaRow.className = 'movie-meta-row';

      var tags = document.createElement('div');
      tags.className = 'movie-tags';

      var genreTag = document.createElement('span');
      genreTag.className = 'tag';
      genreTag.textContent = movie.genre;

      var langTag = document.createElement('span');
      langTag.className = 'tag tag-outline';
      langTag.textContent = movie.language;

      tags.appendChild(genreTag);
      tags.appendChild(langTag);

      var durationLabel = document.createElement('span');
      durationLabel.className = 'text-label-md text-muted tabular-nums';
      durationLabel.textContent = movie.duration;

      metaRow.appendChild(tags);
      metaRow.appendChild(durationLabel);
      body.appendChild(title);
      body.appendChild(metaRow);
      card.appendChild(posterWrap);
      card.appendChild(body);
      return card;
    }

    /**
     * Renders a list of movies into a section grid and toggles section visibility.
     */
    function renderSection(gridEl, sectionEl, countEl, movies, singularSuffix, pluralSuffix) {
      if (gridEl) {
        gridEl.innerHTML = '';
        movies.forEach(function (movie) {
          gridEl.appendChild(createMovieCard(movie));
        });
      }
      if (countEl) {
        countEl.textContent = movies.length + ' ' + (movies.length === 1 ? singularSuffix : pluralSuffix);
      }
      if (sectionEl) {
        sectionEl.classList.toggle('hidden', movies.length === 0);
      }
    }

    /**
     * Applies current filters, updates both sections, and toggles the empty state.
     */
    function applyFilters() {
      var filters = getActiveFilters();
      var matching = filterMovies(allMovies, filters);

      var nowShowing = matching.filter(function (m) { return m.status === 'now-showing'; });
      var comingSoon = matching.filter(function (m) { return m.status === 'upcoming'; });

      renderSection(nowGrid, nowSection, nowCount, nowShowing, 'Film', 'Films');
      renderSection(soonGrid, soonSection, soonCount, comingSoon, 'Upcoming', 'Upcoming');

      if (emptyState) {
        emptyState.classList.toggle('hidden', matching.length > 0);
      }
    }

    /**
     * Clears search, genre, language, and URL query parameters, then re-renders.
     */
    function resetFilters() {
      if (searchInput) searchInput.value = '';
      if (genreSelect) genreSelect.value = 'All';
      if (langSelect) langSelect.value = 'All';
      syncGenreChips('All');

      if (window.history && typeof window.history.replaceState === 'function' && window.location.search) {
        window.history.replaceState(null, '', 'movies.html');
      }

      applyFilters();
    }

    // Bind chip, dropdown, search input, and reset listeners
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var genre = chip.getAttribute('data-genre');
        if (genreSelect) genreSelect.value = genre;
        syncGenreChips(genre);
        applyFilters();
      });
    });

    if (genreSelect) {
      genreSelect.addEventListener('change', function () {
        syncGenreChips(genreSelect.value);
        applyFilters();
      });
    }

    if (langSelect) langSelect.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (clearBtn) clearBtn.addEventListener('click', resetFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);

    // Initialize from URL parameters (?search= and ?genre=)
    var initial = readUrlFilters();
    if (initial.search && searchInput) {
      searchInput.value = initial.search;
    }
    if (initial.genre && genreSelect) {
      genreSelect.value = initial.genre;
      syncGenreChips(initial.genre);
    }

    applyFilters();
  });
})();
