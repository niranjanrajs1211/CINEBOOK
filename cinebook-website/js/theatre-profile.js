/**
 * CineBook Theatre Profile Page Script
 */
(function () {
  'use strict';

  var FACILITY_ICONS = {
    Parking: 'local_parking',
    'Food Court': 'restaurant',
    Restrooms: 'wc',
    'Wheelchair Access': 'accessible',
    'Air Conditioning': 'ac_unit',
    'Snack Bar': 'local_cafe'
  };

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
  }

  function isValidPhone(value) {
    var phone = String(value || '').trim();
    if (!/^\+?[\d\s().-]+$/.test(phone)) return false;
    var digits = phone.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  function isPositiveWholeNumber(value) {
    var number = Number(value);
    return String(value || '').trim() !== '' &&
      isFinite(number) &&
      Math.floor(number) === number &&
      number > 0 &&
      number <= Number.MAX_SAFE_INTEGER;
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

    var params = new URLSearchParams(window.location.search || '');
    var requestedId = params.get('id');
    var hasRequestedPublicProfile = params.has('id');
    var allTheatres = window.CineBookData.getTheatres();
    var matchedPublicTheatre = requestedId
      ? allTheatres.find(function (item) { return item.id === requestedId; })
      : null;
    var isOwnerMode = !hasRequestedPublicProfile;

    var ownerDesktopNav = document.getElementById('owner-desktop-nav');
    var customerDesktopNav = document.getElementById('customer-desktop-nav');
    var ownerLogoutLink = document.getElementById('owner-logout-link');
    var customerOwnerLoginLink = document.getElementById('customer-owner-login-link');
    var ownerMobileLinks = document.querySelectorAll('[data-owner-nav]');
    var customerMobileLinks = document.querySelectorAll('[data-customer-nav]');
    var ownerFooter = document.getElementById('owner-profile-footer');
    var customerFooter = document.getElementById('customer-profile-footer');
    var editSection = document.getElementById('edit-profile');
    var editButton = document.getElementById('open-edit-profile-btn');

    if (ownerDesktopNav) ownerDesktopNav.classList.toggle('hidden', !isOwnerMode);
    if (customerDesktopNav) customerDesktopNav.classList.toggle('hidden', isOwnerMode);
    if (ownerLogoutLink) ownerLogoutLink.classList.toggle('hidden', !isOwnerMode);
    if (customerOwnerLoginLink) customerOwnerLoginLink.classList.toggle('hidden', isOwnerMode);
    ownerMobileLinks.forEach(function (link) {
      link.classList.toggle('hidden', !isOwnerMode);
    });
    customerMobileLinks.forEach(function (link) {
      link.classList.toggle('hidden', isOwnerMode);
    });
    if (ownerFooter) ownerFooter.classList.toggle('hidden', !isOwnerMode);
    if (customerFooter) customerFooter.classList.toggle('hidden', isOwnerMode);
    if (editSection) editSection.classList.add('hidden');
    if (editButton) {
      editButton.classList.toggle('hidden', !isOwnerMode);
      editButton.setAttribute('aria-expanded', 'false');
    }

    if (hasRequestedPublicProfile && !matchedPublicTheatre) {
      document.getElementById('profile-cover').classList.add('hidden');
      document.getElementById('profile-content').classList.add('hidden');
      document.getElementById('profile-not-found').classList.remove('hidden');
      document.title = 'Theatre Not Found · CineBook';
      return;
    }

    var publicGallery = matchedPublicTheatre && matchedPublicTheatre.gallery;
    if (matchedPublicTheatre && (!Array.isArray(publicGallery) || publicGallery.length === 0)) {
      publicGallery = allTheatres.map(function (item) { return item.image; }).filter(Boolean).slice(0, 4);
    }

    var theatre = matchedPublicTheatre
      ? Object.assign({}, matchedPublicTheatre, { gallery: publicGallery })
      : window.CineBookData.getOwnerTheatre();

    if (!isOwnerMode) {
      if (editSection) editSection.classList.add('hidden');
      document.title = theatre.name + ' · CineBook';
    }

    var titleEl = document.getElementById('profile-title');
    var locationLineEl = document.getElementById('profile-location-line');
    var coverImageEl = document.getElementById('profile-cover-img');
    var descriptionEl = document.getElementById('profile-description');
    var addressEl = document.getElementById('profile-address');
    var phoneEl = document.getElementById('profile-phone');
    var emailEl = document.getElementById('profile-email');
    var screensCountEl = document.getElementById('profile-screens-count');
    var screensPillsEl = document.getElementById('profile-screens-pills');
    var facilitiesGridEl = document.getElementById('profile-facilities-grid');
    var galleryGridEl = document.getElementById('profile-gallery-grid');
    var footerVenueEl = document.getElementById('profile-footer-venue');

    var form = document.getElementById('edit-profile-form');
    var nameInput = document.getElementById('edit-name');
    var screensInput = document.getElementById('edit-screens');
    var descriptionInput = document.getElementById('edit-desc');
    var addressInput = document.getElementById('edit-address');
    var phoneInput = document.getElementById('edit-phone');
    var emailInput = document.getElementById('edit-email');
    var savedPill = document.getElementById('profile-saved-pill');
    var resetButton = document.getElementById('reset-profile-btn');
    var cancelButton = document.getElementById('cancel-profile-btn');

    function renderProfile() {
      if (titleEl) titleEl.textContent = theatre.name;
      if (locationLineEl) {
        locationLineEl.textContent = [theatre.location, theatre.address].filter(Boolean).join(' · ');
      }
      if (coverImageEl) {
        coverImageEl.src = theatre.image;
        coverImageEl.alt = theatre.name + ' cover';
      }
      if (descriptionEl) descriptionEl.textContent = theatre.description;
      if (addressEl) addressEl.textContent = theatre.address;
      if (phoneEl) phoneEl.textContent = theatre.phone;
      if (emailEl) emailEl.textContent = theatre.email;
      if (footerVenueEl) footerVenueEl.textContent = theatre.name;
      document.title = theatre.name + ' · CineBook';

      var screenCount = Number(theatre.screens) || 1;
      if (screensCountEl) screensCountEl.textContent = 'Number of screens: ' + screenCount;
      if (screensPillsEl) {
        screensPillsEl.innerHTML = '';
        var visibleScreens = Math.min(screenCount, 12);
        for (var i = 1; i <= visibleScreens; i += 1) {
          var pill = document.createElement('span');
          pill.className = 'badge badge-neutral';
          pill.textContent = 'Screen ' + i;
          screensPillsEl.appendChild(pill);
        }
        if (screenCount > visibleScreens) {
          var morePill = document.createElement('span');
          morePill.className = 'badge badge-neutral';
          morePill.textContent = '+' + (screenCount - visibleScreens) + ' more';
          screensPillsEl.appendChild(morePill);
        }
      }

      if (facilitiesGridEl) {
        facilitiesGridEl.innerHTML = '';
        (theatre.facilities || []).forEach(function (facility) {
          var tile = document.createElement('div');
          tile.className = 'facility-tile';
          var icon = document.createElement('span');
          icon.className = 'material-symbols-outlined';
          icon.style.color = 'var(--color-primary-container)';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = FACILITY_ICONS[facility] || 'check_circle';
          var text = document.createElement('span');
          text.className = 'text-label-md';
          text.textContent = facility;
          tile.appendChild(icon);
          tile.appendChild(text);
          facilitiesGridEl.appendChild(tile);
        });
      }

      if (galleryGridEl) {
        galleryGridEl.innerHTML = '';
        (theatre.gallery || []).forEach(function (source, index) {
          var wrap = document.createElement('div');
          wrap.className = 'gallery-thumb';
          var image = document.createElement('img');
          image.src = source;
          image.alt = theatre.name + ' gallery view ' + (index + 1);
          wrap.appendChild(image);
          galleryGridEl.appendChild(wrap);
        });
      }
    }

    function clearValidation() {
      [
        [nameInput, 'edit-name-error'],
        [screensInput, 'edit-screens-error'],
        [descriptionInput, 'edit-desc-error'],
        [addressInput, 'edit-address-error'],
        [phoneInput, 'edit-phone-error'],
        [emailInput, 'edit-email-error']
      ].forEach(function (field) {
        setFieldError(field[0], document.getElementById(field[1]), true);
      });
    }

    function populateForm() {
      if (nameInput) nameInput.value = theatre.name || '';
      if (screensInput) screensInput.value = String(theatre.screens || '');
      if (descriptionInput) descriptionInput.value = theatre.description || '';
      if (addressInput) addressInput.value = theatre.address || '';
      if (phoneInput) phoneInput.value = theatre.phone || '';
      if (emailInput) emailInput.value = theatre.email || '';

      document.querySelectorAll('input[name="facility"]').forEach(function (checkbox) {
        checkbox.checked = (theatre.facilities || []).indexOf(checkbox.value) !== -1;
      });
      clearValidation();
    }

    function setEditMode(open) {
      if (!isOwnerMode || !editSection) return;
      editSection.classList.toggle('hidden', !open);
      if (editButton) editButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        populateForm();
        if (savedPill) savedPill.classList.add('hidden');
        editSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (nameInput) nameInput.focus({ preventScroll: true });
      }
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!isOwnerMode) return;

        var name = nameInput.value.trim();
        var description = descriptionInput.value.trim();
        var address = addressInput.value.trim();
        var phone = phoneInput.value.trim();
        var email = emailInput.value.trim();
        var screensValue = screensInput.value.trim();
        var nameValid = name.length > 0;
        var descriptionValid = description.length > 0;
        var addressValid = address.length > 0;
        var phoneValid = isValidPhone(phone);
        var emailValid = isValidEmail(email);
        var screensValid = isPositiveWholeNumber(screensValue);

        setFieldError(nameInput, document.getElementById('edit-name-error'), nameValid, 'Enter the theatre name.');
        setFieldError(
          descriptionInput,
          document.getElementById('edit-desc-error'),
          descriptionValid,
          'Enter a theatre description.'
        );
        setFieldError(addressInput, document.getElementById('edit-address-error'), addressValid, 'Enter the theatre address.');
        setFieldError(phoneInput, document.getElementById('edit-phone-error'), phoneValid, 'Enter a valid contact phone number.');
        setFieldError(emailInput, document.getElementById('edit-email-error'), emailValid, 'Enter a valid contact email address.');
        setFieldError(
          screensInput,
          document.getElementById('edit-screens-error'),
          screensValid,
          'Enter a positive whole number of screens.'
        );

        if (!nameValid || !descriptionValid || !addressValid || !phoneValid || !emailValid || !screensValid) {
          var firstInvalid = form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var selectedFacilities = [];
        document.querySelectorAll('input[name="facility"]:checked').forEach(function (checkbox) {
          selectedFacilities.push(checkbox.value);
        });

        var updatedTheatre = Object.assign({}, theatre, {
          name: name,
          screens: Number(screensValue),
          description: description,
          address: address,
          phone: phone,
          email: email,
          facilities: selectedFacilities
        });
        if (!window.CineBookData.saveOwnerTheatre(updatedTheatre)) {
          showStorageError();
          return;
        }

        theatre = updatedTheatre;
        renderProfile();
        if (savedPill) savedPill.classList.remove('hidden');
        setEditMode(false);
        showToast('Profile updated (saved in this browser)', 'success');
      });
    }

    if (editButton && isOwnerMode) {
      editButton.addEventListener('click', function () {
        setEditMode(editSection.classList.contains('hidden'));
      });
    }

    if (resetButton) {
      resetButton.addEventListener('click', function () {
        populateForm();
        if (savedPill) savedPill.classList.add('hidden');
      });
    }

    if (cancelButton) {
      cancelButton.addEventListener('click', function () {
        populateForm();
        if (savedPill) savedPill.classList.add('hidden');
        setEditMode(false);
      });
    }

    renderProfile();
    if (isOwnerMode) populateForm();
  });
})();
