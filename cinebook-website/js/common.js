/**
 * CineBook Shared Navigation, Footer, and Toast Utilities
 */
(function (global) {
  'use strict';

  function getCurrentPageName() {
    var path = global.location.pathname || '';
    var file = path.split('/').pop();
    return file || 'index.html';
  }

  function highlightActiveLinks() {
    var current = getCurrentPageName();
    var links = document.querySelectorAll('[data-nav-page]');
    links.forEach(function (link) {
      var target = link.getAttribute('data-nav-page');
      var isActive = target === current;
      if (isActive) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('nav-toggle-btn');
    var mobilePanel = document.getElementById('mobile-nav-panel');
    var toggleIcon = document.getElementById('nav-toggle-icon');

    if (!toggleBtn || !mobilePanel) {
      return;
    }

    function setOpen(open) {
      mobilePanel.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (toggleIcon) {
        toggleIcon.textContent = open ? 'close' : 'menu';
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = mobilePanel.classList.contains('is-open');
      setOpen(!isOpen);
    });

    mobilePanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobilePanel.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function ensureToastContainer() {
    var container = document.getElementById('cinebook-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cinebook-toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type, durationMs) {
    var variant = type || 'info';
    var timeout = typeof durationMs === 'number' ? durationMs : 3200;
    var container = ensureToastContainer();

    var toast = document.createElement('div');
    toast.className = 'toast' + (variant === 'success' ? ' toast-success' : variant === 'error' ? ' toast-error' : '');
    toast.setAttribute('role', 'status');

    var icon = document.createElement('span');
    icon.className = 'material-symbols-outlined';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = variant === 'success' ? 'check_circle' : variant === 'error' ? 'error' : 'info';

    var text = document.createElement('span');
    text.textContent = message;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    var closeIcon = document.createElement('span');
    closeIcon.className = 'material-symbols-outlined';
    closeIcon.setAttribute('aria-hidden', 'true');
    closeIcon.textContent = 'close';
    closeBtn.appendChild(closeIcon);

    function dismiss() {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }

    closeBtn.addEventListener('click', dismiss);

    toast.appendChild(icon);
    toast.appendChild(text);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    if (timeout > 0) {
      global.setTimeout(dismiss, timeout);
    }

    return toast;
  }

  function initOwnerLogoutLinks() {
    var logoutLinks = document.querySelectorAll('[data-owner-logout]');
    logoutLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (global.CineBookData) {
          global.CineBookData.saveOwnerSession({ loggedIn: false, email: '' });
        }
      });
    });
  }

  function protectOwnerPages() {
    var currentPage = getCurrentPageName();
    var ownerPages = ['owner-home.html', 'owner-dashboard.html', 'theatre-profile.html'];
    if (ownerPages.indexOf(currentPage) === -1) {
      return;
    }

    var isPublicTheatreProfile = currentPage === 'theatre-profile.html' &&
      new URLSearchParams(global.location.search || '').has('id');
    if (isPublicTheatreProfile) {
      return;
    }

    var isLoggedIn = global.CineBookData &&
      typeof global.CineBookData.getOwnerLoggedIn === 'function' &&
      global.CineBookData.getOwnerLoggedIn();
    if (!isLoggedIn) {
      global.location.replace('owner-login.html');
    }
  }

  protectOwnerPages();

  document.addEventListener('DOMContentLoaded', function () {
    highlightActiveLinks();
    initMobileMenu();
    initOwnerLogoutLinks();
  });

  global.CineBookCommon = {
    getCurrentPageName: getCurrentPageName,
    showToast: showToast
  };
})(window);
