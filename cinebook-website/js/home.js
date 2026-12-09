/**
 * CineBook Home Page Script
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.CineBookData) return;

    var movies = window.CineBookData.getMovies()
      .filter(function (m) {
        return m.status === 'now-showing';
      })
      .sort(function (a, b) {
        return Number(b.trending === true) - Number(a.trending === true);
      })
      .slice(0, 5);

    var theatres = window.CineBookData.getTheatres().slice(0, 3);

    var moviesGrid = document.getElementById('home-movies-grid');
    var theatresGrid = document.getElementById('home-theatres-grid');
    var searchForm = document.getElementById('home-search-form');
    var searchInput = document.getElementById('home-search-input');

    function createMovieCard(movie) {
      var card = document.createElement('a');
      card.href = 'movie-details.html?id=' + encodeURIComponent(movie.id);
      card.className = 'card card-interactive';
      card.setAttribute('data-movie-genre', movie.genre);

      var posterWrap = document.createElement('div');
      posterWrap.className = 'movie-poster-wrap';

      var img = document.createElement('img');
      img.src = movie.poster;
      img.alt = movie.title + ' movie poster';
      posterWrap.appendChild(img);

      if (movie.trending) {
        var badge = document.createElement('span');
        badge.className = 'badge badge-primary movie-badge-top';
        badge.textContent = 'Trending';
        posterWrap.appendChild(badge);
      }

      var body = document.createElement('div');
      body.className = 'movie-card-body';

      var title = document.createElement('h3');
      title.className = 'text-title-md card-title';
      title.textContent = movie.title;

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
      body.appendChild(title);
      body.appendChild(tags);
      card.appendChild(posterWrap);
      card.appendChild(body);
      return card;
    }

    function createTheatreCard(theatre) {
      var article = document.createElement('article');
      article.className = 'card';

      var media = document.createElement('div');
      media.className = 'theatre-media';
      var img = document.createElement('img');
      img.src = theatre.image;
      img.alt = theatre.name + ' theatre';
      media.appendChild(img);

      var body = document.createElement('div');
      body.className = 'theatre-card-body';

      var top = document.createElement('div');
      top.className = 'theatre-card-copy';

      var title = document.createElement('h3');
      title.className = 'text-title-lg';
      title.textContent = theatre.name;

      var loc = document.createElement('p');
      loc.className = 'text-body-sm text-muted';
      loc.textContent = theatre.location;

      top.appendChild(title);
      top.appendChild(loc);

      var highlight = document.createElement('p');
      highlight.className = 'text-body-md theatre-highlight';
      highlight.textContent = theatre.highlight || theatre.description;

      body.appendChild(top);
      body.appendChild(highlight);
      article.appendChild(media);
      article.appendChild(body);
      return article;
    }

    if (moviesGrid) {
      moviesGrid.innerHTML = '';
      movies.forEach(function (movie) {
        moviesGrid.appendChild(createMovieCard(movie));
      });
    }

    if (theatresGrid) {
      theatresGrid.innerHTML = '';
      theatres.forEach(function (theatre) {
        theatresGrid.appendChild(createTheatreCard(theatre));
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var query = searchInput ? searchInput.value.trim() : '';
        if (query) {
          window.location.href = 'movies.html?search=' + encodeURIComponent(query);
        } else {
          window.location.href = 'movies.html';
        }
      });
    }
  });
})();
