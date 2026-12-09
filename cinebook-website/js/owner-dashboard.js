/**
 * CineBook Owner Dashboard Page Script
 */
(function () {
  'use strict';

  function parseTimeTo24h(value) {
    var time = String(value || '').trim();
    var match24 = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time);
    if (match24) {
      return ('0' + parseInt(match24[1], 10)).slice(-2) + ':' + match24[2];
    }

    var match12 = /^(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i.exec(time);
    if (!match12) return null;

    var hour = parseInt(match12[1], 10) % 12;
    if (match12[3].toUpperCase() === 'PM') hour += 12;
    return ('0' + hour).slice(-2) + ':' + match12[2];
  }

  function formatTime12h(value) {
    var normalized = parseTimeTo24h(value);
    if (!normalized) return '';

    var parts = normalized.split(':');
    var hour = parseInt(parts[0], 10);
    return (hour % 12 || 12) + ':' + parts[1] + ' ' + (hour >= 12 ? 'PM' : 'AM');
  }

  function parseTimesList(value) {
    var parts = String(value || '').split(',');
    var times = [];

    if (!String(value || '').trim()) return null;

    for (var i = 0; i < parts.length; i += 1) {
      var normalized = parseTimeTo24h(parts[i]);
      if (!normalized || times.indexOf(normalized) !== -1) return null;
      times.push(normalized);
    }

    return times;
  }

  function isValidDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var date = new Date(value + 'T00:00:00');
    return !isNaN(date.getTime()) &&
      date.getFullYear() === Number(value.slice(0, 4)) &&
      date.getMonth() + 1 === Number(value.slice(5, 7)) &&
      date.getDate() === Number(value.slice(8, 10));
  }

  function getLocalDateISO() {
    var date = new Date();
    var month = ('0' + (date.getMonth() + 1)).slice(-2);
    var day = ('0' + date.getDate()).slice(-2);
    return date.getFullYear() + '-' + month + '-' + day;
  }

  function parsePositivePrice(value) {
    if (String(value == null ? '' : value).trim() === '') return null;
    var price = Number(value);
    return isFinite(price) && price > 0 ? price : null;
  }

  function formatCurrency(value) {
    return '₹' + Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function setFieldError(input, errorElement, valid, message) {
    if (input) {
      input.classList.toggle('is-invalid', !valid);
      input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    }
    if (errorElement) {
      if (message) errorElement.textContent = message;
      errorElement.classList.toggle('hidden', valid);
    }
  }

  function showToast(message, type) {
    if (window.CineBookCommon) {
      window.CineBookCommon.showToast(message, type);
    }
  }

  function showStorageError() {
    showToast('Could not save your changes in this browser.', 'error');
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.CineBookData) return;

    var theatre = window.CineBookData.getOwnerTheatre();
    var movies = window.CineBookData.getMovies();
    var showtimes = window.CineBookData.getShowtimes();
    var bookings = window.CineBookData.getBookings();
    var revenue = window.CineBookData.getRevenue();

    var sidebarVenue = document.getElementById('sidebar-venue-name');
    var headerVenue = document.getElementById('dashboard-venue-name');
    var headerLoc = document.getElementById('dashboard-venue-location');
    if (sidebarVenue) sidebarVenue.textContent = theatre.name;
    if (headerVenue) headerVenue.textContent = theatre.name;
    if (headerLoc) headerLoc.textContent = theatre.location;

    var tbody = document.getElementById('showtimes-tbody');
    var bookingsBody = document.getElementById('bookings-tbody');
    var revenueBars = document.getElementById('revenue-bars');
    var addMovieSel = document.getElementById('add-movie');
    var addScreenSel = document.getElementById('add-screen');
    var editMovieSel = document.getElementById('edit-movie');
    var editScreenSel = document.getElementById('edit-screen');
    var addForm = document.getElementById('add-showtime-form');
    var addDateInput = document.getElementById('add-date');
    var addTimeInput = document.getElementById('add-time');
    var addPriceInput = document.getElementById('add-price');
    var editModal = document.getElementById('edit-showtime-modal');
    var editForm = document.getElementById('edit-showtime-form');
    var editIdInput = document.getElementById('edit-showtime-id');
    var editDateInput = document.getElementById('edit-date');
    var editTimesInput = document.getElementById('edit-times');
    var editPriceInput = document.getElementById('edit-price');
    var cancelEditBtn = document.getElementById('cancel-edit-btn');
    var closeEditBtn = document.getElementById('close-edit-modal-btn');
    var deleteShowtimeBtn = document.getElementById('delete-showtime-btn');

    function notifyFieldValidity(input, errorId, valid, message) {
      setFieldError(input, document.getElementById(errorId), valid, message);
    }

    function populateMovieSelect(select, selectedValue) {
      if (!select) return;
      select.innerHTML = '';

      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Select a movie';
      select.appendChild(placeholder);

      movies.forEach(function (movie) {
        var option = document.createElement('option');
        option.value = movie.title;
        option.textContent = movie.title;
        select.appendChild(option);
      });

      if (selectedValue && !movies.some(function (movie) { return movie.title === selectedValue; })) {
        var legacyOption = document.createElement('option');
        legacyOption.value = selectedValue;
        legacyOption.textContent = selectedValue;
        select.appendChild(legacyOption);
      }

      select.value = selectedValue || '';
    }

    function populateScreenSelect(select, selectedValue) {
      if (!select) return;
      select.innerHTML = '';

      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Select a screen';
      select.appendChild(placeholder);

      var screenCount = Math.max(1, parseInt(theatre.screens, 10) || 1);
      for (var i = 1; i <= screenCount; i += 1) {
        var option = document.createElement('option');
        option.value = i === 1 ? 'Screen 1 (Dolby)' : (i === 2 ? 'Screen 2 (IMAX)' : 'Screen ' + i);
        option.textContent = option.value;
        select.appendChild(option);
      }

      if (selectedValue && !Array.prototype.some.call(select.options, function (option) {
        return option.value === selectedValue;
      })) {
        var legacyOption = document.createElement('option');
        legacyOption.value = selectedValue;
        legacyOption.textContent = selectedValue;
        select.appendChild(legacyOption);
      }

      select.value = selectedValue || '';
    }

    // Normalize stored 12-hour strings and form values before comparing time slots.
    function hasDuplicateShowtime(screen, date, candidateTimes, ignoredId) {
      var normalizedScreen = String(screen || '').trim().toLowerCase();
      return showtimes.some(function (showtime) {
        if (ignoredId && showtime.id === ignoredId) return false;
        if (String(showtime.screen || '').trim().toLowerCase() !== normalizedScreen) return false;
        if (showtime.date !== date) return false;

        var existingTimes = (showtime.times || []).map(parseTimeTo24h);
        return candidateTimes.some(function (time) {
          return existingTimes.indexOf(time) !== -1;
        });
      });
    }

    function updateMetrics() {
      var uniqueMovies = {};
      var totalSlots = 0;
      showtimes.forEach(function (showtime) {
        if (showtime.movieTitle) uniqueMovies[showtime.movieTitle] = true;
        totalSlots += (showtime.times || []).length;
      });

      var totalBookings = bookings.reduce(function (sum, booking) {
        var count = Number(booking.bookings);
        return sum + (isFinite(count) ? count : 0);
      }, 0);
      var totalRevenue = revenue.reduce(function (sum, item) {
        var amount = Number(item.revenue);
        return sum + (isFinite(amount) ? amount : 0);
      }, 0);

      var moviesCount = document.getElementById('metric-movies-count');
      var showtimesCount = document.getElementById('metric-showtimes-count');
      var bookingsCount = document.getElementById('metric-bookings-count');
      var revenueTotal = document.getElementById('metric-revenue-total');
      var entriesCount = document.getElementById('table-entries-count');

      if (moviesCount) moviesCount.textContent = String(Object.keys(uniqueMovies).length);
      if (showtimesCount) showtimesCount.textContent = String(totalSlots);
      if (bookingsCount) bookingsCount.textContent = String(totalBookings);
      if (revenueTotal) revenueTotal.textContent = formatCurrency(totalRevenue);
      if (entriesCount) entriesCount.textContent = showtimes.length + ' Active Entries';
    }

    // Only refresh the dashboard after the LocalStorage write succeeds.
    function saveShowtimes(nextShowtimes) {
      if (!window.CineBookData.saveShowtimes(nextShowtimes)) {
        showStorageError();
        return false;
      }
      showtimes = nextShowtimes;
      renderShowtimesTable();
      return true;
    }

    function createShowtimeId() {
      var baseId = 'show-' + Date.now();
      var id = baseId;
      var suffix = 1;
      while (showtimes.some(function (showtime) { return showtime.id === id; })) {
        id = baseId + '-' + suffix;
        suffix += 1;
      }
      return id;
    }

    function openEditModal(item) {
      if (!editModal || typeof editModal.showModal !== 'function') {
        showToast('This browser does not support the showtime editor dialog.', 'error');
        return;
      }

      editIdInput.value = item.id;
      populateMovieSelect(editMovieSel, item.movieTitle);
      populateScreenSelect(editScreenSel, item.screen);
      editDateInput.value = item.date || '';
      editTimesInput.value = (item.times || []).join(', ');
      editPriceInput.value = String(item.price);

      editForm.querySelectorAll('.form-error').forEach(function (error) {
        error.classList.add('hidden');
      });
      editForm.querySelectorAll('[aria-invalid="true"]').forEach(function (input) {
        input.classList.remove('is-invalid');
        input.setAttribute('aria-invalid', 'false');
      });

      editModal.showModal();
    }

    function renderShowtimesTable() {
      if (!tbody) return;
      tbody.innerHTML = '';

      if (showtimes.length === 0) {
        var emptyRow = document.createElement('tr');
        var emptyCell = document.createElement('td');
        emptyCell.colSpan = 5;
        emptyCell.className = 'text-body-md text-muted';
        emptyCell.textContent = 'No showtimes yet. Add one using the form below.';
        emptyRow.appendChild(emptyCell);
        tbody.appendChild(emptyRow);
      }

      showtimes.forEach(function (item, index) {
        var row = document.createElement('tr');
        var movieCell = document.createElement('td');
        movieCell.className = 'text-title-md';
        movieCell.textContent = item.movieTitle || 'Untitled movie';

        var screenCell = document.createElement('td');
        screenCell.className = 'text-body-md text-muted';
        screenCell.textContent = item.screen || '—';

        var timesCell = document.createElement('td');
        timesCell.className = 'text-body-md tabular-nums';
        var dateLabel = document.createElement('span');
        dateLabel.className = 'text-label-md text-muted';
        dateLabel.textContent = item.date || 'Date not set';
        var timesLabel = document.createElement('div');
        timesLabel.textContent = (item.times || []).join(', ') || 'No times set';
        timesCell.appendChild(dateLabel);
        timesCell.appendChild(timesLabel);

        var priceCell = document.createElement('td');
        var priceWrap = document.createElement('div');
        priceWrap.style.display = 'inline-flex';
        priceWrap.style.alignItems = 'center';
        priceWrap.style.gap = '6px';
        priceWrap.style.flexWrap = 'wrap';

        var rupee = document.createElement('span');
        rupee.textContent = '₹';
        var priceInput = document.createElement('input');
        priceInput.type = 'number';
        priceInput.min = '0.01';
        priceInput.step = 'any';
        priceInput.value = String(item.price);
        priceInput.className = 'form-input tabular-nums';
        priceInput.style.width = '84px';
        priceInput.style.padding = '4px 8px';
        priceInput.setAttribute('aria-label', 'Ticket price for ' + item.movieTitle);
        priceInput.setAttribute('aria-invalid', 'false');

        var priceError = document.createElement('span');
        priceError.id = 'showtime-price-error-' + index;
        priceError.className = 'form-error hidden';
        priceError.setAttribute('role', 'alert');
        priceError.textContent = 'Enter a price greater than ₹0.';
        priceError.style.flexBasis = '100%';
        priceInput.setAttribute('aria-describedby', priceError.id);

        var savePriceButton = document.createElement('button');
        savePriceButton.type = 'button';
        savePriceButton.className = 'btn btn-primary btn-sm';
        savePriceButton.textContent = 'Save';
        savePriceButton.addEventListener('click', function () {
          var nextPrice = parsePositivePrice(priceInput.value);
          setFieldError(priceInput, priceError, nextPrice !== null);
          if (nextPrice === null) return;

          var updatedShowtimes = showtimes.map(function (showtime) {
            return showtime.id === item.id
              ? Object.assign({}, showtime, { price: nextPrice })
              : showtime;
          });
          if (saveShowtimes(updatedShowtimes)) {
            showToast('Price updated for ' + item.movieTitle + '.', 'success');
          }
        });

        priceWrap.appendChild(rupee);
        priceWrap.appendChild(priceInput);
        priceWrap.appendChild(savePriceButton);
        priceWrap.appendChild(priceError);
        priceCell.appendChild(priceWrap);

        var actionsCell = document.createElement('td');
        actionsCell.style.textAlign = 'right';
        var editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'btn btn-secondary btn-sm';
        var editIcon = document.createElement('span');
        editIcon.className = 'material-symbols-outlined';
        editIcon.style.fontSize = '15px';
        editIcon.setAttribute('aria-hidden', 'true');
        editIcon.textContent = 'edit';
        var editLabel = document.createElement('span');
        editLabel.textContent = 'Edit';
        editButton.appendChild(editIcon);
        editButton.appendChild(editLabel);
        editButton.addEventListener('click', function () {
          openEditModal(item);
        });
        actionsCell.appendChild(editButton);

        row.appendChild(movieCell);
        row.appendChild(screenCell);
        row.appendChild(timesCell);
        row.appendChild(priceCell);
        row.appendChild(actionsCell);
        tbody.appendChild(row);
      });

      updateMetrics();
    }

    function renderBookingsAndRevenue() {
      if (bookingsBody) {
        bookingsBody.innerHTML = '';
        bookings.forEach(function (booking) {
          var row = document.createElement('tr');
          var movieCell = document.createElement('td');
          movieCell.style.paddingLeft = '0';
          movieCell.className = 'text-body-md';
          movieCell.textContent = booking.movieTitle;

          var countCell = document.createElement('td');
          countCell.className = 'text-body-md tabular-nums';
          countCell.textContent = String(booking.bookings);

          var statusCell = document.createElement('td');
          statusCell.style.textAlign = 'right';
          statusCell.style.paddingRight = '0';
          var badge = document.createElement('span');
          badge.className = 'badge ' + (booking.status === 'Filling Fast' ? 'badge-success' : 'badge-neutral');
          badge.textContent = booking.status;
          statusCell.appendChild(badge);

          row.appendChild(movieCell);
          row.appendChild(countCell);
          row.appendChild(statusCell);
          bookingsBody.appendChild(row);
        });
      }

      if (!revenueBars) return;
      revenueBars.innerHTML = '';
      var maxRevenue = revenue.reduce(function (max, item) {
        return Math.max(max, Number(item.revenue) || 0);
      }, 0);

      revenue.forEach(function (item) {
        var wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.gap = '4px';

        var row = document.createElement('div');
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.justifyContent = 'space-between';

        var label = document.createElement('span');
        label.className = 'text-body-md';
        label.textContent = item.movieTitle;

        var amount = document.createElement('span');
        amount.className = 'text-label-md tabular-nums';
        amount.textContent = formatCurrency(item.revenue);
        row.appendChild(label);
        row.appendChild(amount);

        var track = document.createElement('div');
        track.className = 'progress-track';
        var fill = document.createElement('div');
        fill.className = 'progress-fill';
        fill.style.width = maxRevenue > 0
          ? Math.round((Number(item.revenue) / maxRevenue) * 100) + '%'
          : '0%';
        track.appendChild(fill);

        wrap.appendChild(row);
        wrap.appendChild(track);
        revenueBars.appendChild(wrap);
      });
    }

    if (addMovieSel) populateMovieSelect(addMovieSel, '');
    if (editMovieSel) populateMovieSelect(editMovieSel, '');
    populateScreenSelect(addScreenSel, '');
    if (addDateInput && !addDateInput.value) addDateInput.value = getLocalDateISO();

    if (addForm) {
      addForm.addEventListener('submit', function (event) {
        event.preventDefault();

        var movieTitle = addMovieSel ? addMovieSel.value.trim() : '';
        var screen = addScreenSel ? addScreenSel.value.trim() : '';
        var date = addDateInput ? addDateInput.value.trim() : '';
        var time = addTimeInput ? parseTimeTo24h(addTimeInput.value) : null;
        var price = addPriceInput ? parsePositivePrice(addPriceInput.value) : null;
        var duplicate = Boolean(time && date && screen && hasDuplicateShowtime(screen, date, [time]));
        var movieValid = Boolean(movieTitle && movies.some(function (movie) { return movie.title === movieTitle; }));
        var screenValid = Boolean(screen);
        var dateValid = isValidDate(date);
        var timeValid = Boolean(time && !duplicate);
        var priceValid = price !== null;

        notifyFieldValidity(addMovieSel, 'add-movie-error', movieValid, 'Select a movie.');
        notifyFieldValidity(addScreenSel, 'add-screen-error', screenValid, 'Select a screen.');
        notifyFieldValidity(addDateInput, 'add-date-error', dateValid, 'Enter a valid date.');
        notifyFieldValidity(
          addTimeInput,
          'add-time-error',
          timeValid,
          duplicate ? 'That screen already has a showtime at this date and time.' : 'Enter a valid time.'
        );
        notifyFieldValidity(addPriceInput, 'add-price-error', priceValid, 'Enter a valid ticket price greater than ₹0.');

        if (!movieValid || !screenValid || !dateValid || !timeValid || !priceValid) return;

        var newShowtime = {
          id: createShowtimeId(),
          movieTitle: movieTitle,
          screen: screen,
          date: date,
          times: [formatTime12h(time)],
          price: price
        };
        if (!saveShowtimes(showtimes.concat(newShowtime))) return;

        addForm.reset();
        if (addDateInput) addDateInput.value = getLocalDateISO();
        showToast('Showtime added locally.', 'success');
      });
    }

    if (editForm) {
      editForm.addEventListener('submit', function (event) {
        event.preventDefault();

        var id = editIdInput.value;
        var target = showtimes.find(function (showtime) { return showtime.id === id; });
        var movieTitle = editMovieSel ? editMovieSel.value.trim() : '';
        var screen = editScreenSel ? editScreenSel.value.trim() : '';
        var date = editDateInput ? editDateInput.value.trim() : '';
        var times = editTimesInput ? parseTimesList(editTimesInput.value) : null;
        var price = editPriceInput ? parsePositivePrice(editPriceInput.value) : null;
        var duplicate = Boolean(target && times && date && screen && hasDuplicateShowtime(screen, date, times, id));
        var movieValid = Boolean(movieTitle && (
          movies.some(function (movie) { return movie.title === movieTitle; }) ||
          movieTitle === target.movieTitle
        ));
        var screenValid = Boolean(screen);
        var dateValid = isValidDate(date);
        var timesValid = Boolean(times && !duplicate);
        var priceValid = price !== null;

        if (!target) {
          showToast('This showtime no longer exists. Close the editor and try again.', 'error');
          return;
        }

        notifyFieldValidity(editMovieSel, 'edit-movie-error', movieValid, 'Select a movie.');
        notifyFieldValidity(editScreenSel, 'edit-screen-error', screenValid, 'Select a screen.');
        notifyFieldValidity(editDateInput, 'edit-date-error', dateValid, 'Enter a valid date.');
        notifyFieldValidity(
          editTimesInput,
          'edit-times-error',
          timesValid,
          duplicate
            ? 'That screen already has a showtime at this date and time.'
            : 'Enter valid times separated by commas, without duplicates.'
        );
        notifyFieldValidity(editPriceInput, 'edit-price-error', priceValid, 'Enter a valid ticket price greater than ₹0.');

        if (!movieValid || !screenValid || !dateValid || !timesValid || !priceValid) return;

        var updatedShowtime = Object.assign({}, target, {
          movieTitle: movieTitle,
          screen: screen,
          date: date,
          times: times.map(formatTime12h),
          price: price
        });
        var updatedShowtimes = showtimes.map(function (showtime) {
          return showtime.id === id ? updatedShowtime : showtime;
        });

        if (saveShowtimes(updatedShowtimes)) {
          editModal.close();
          showToast('Showtime updated.', 'success');
        }
      });
    }

    function closeEditModal() {
      if (editModal && editModal.open) editModal.close();
    }

    if (cancelEditBtn) cancelEditBtn.addEventListener('click', closeEditModal);
    if (closeEditBtn) closeEditBtn.addEventListener('click', closeEditModal);

    if (deleteShowtimeBtn) {
      deleteShowtimeBtn.addEventListener('click', function () {
        var id = editIdInput.value;
        var target = showtimes.find(function (showtime) { return showtime.id === id; });
        if (!target) {
          showToast('This showtime no longer exists. Close the editor and try again.', 'error');
          return;
        }
        if (!window.confirm('Delete this showtime? This action cannot be undone.')) return;

        var remainingShowtimes = showtimes.filter(function (showtime) {
          return showtime.id !== id;
        });
        if (saveShowtimes(remainingShowtimes)) {
          closeEditModal();
          showToast('Showtime deleted.', 'success');
        }
      });
    }

    renderShowtimesTable();
    renderBookingsAndRevenue();
  });
})();
