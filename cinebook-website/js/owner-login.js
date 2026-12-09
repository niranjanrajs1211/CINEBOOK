/**
 * CineBook Owner Login Page Script
 */
(function () {
  'use strict';

  var MIN_PASSWORD_LENGTH = 8;

  document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.getElementById('toggle-password-btn');
    var toggleIcon = document.getElementById('toggle-password-icon');
    var pwdInput = document.getElementById('owner-password');
    var emailInput = document.getElementById('owner-email');
    var emailErr = document.getElementById('owner-email-error');
    var pwdErr = document.getElementById('owner-password-error');
    var failedBanner = document.getElementById('login-failed-banner');
    var form = document.getElementById('owner-login-form');

    if (toggleBtn && pwdInput) {
      toggleBtn.addEventListener('click', function () {
        var isPwd = pwdInput.getAttribute('type') === 'password';
        pwdInput.setAttribute('type', isPwd ? 'text' : 'password');
        if (toggleIcon) toggleIcon.textContent = isPwd ? 'visibility_off' : 'visibility';
        toggleBtn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailVal = emailInput ? emailInput.value.trim() : '';
        var pwdVal = pwdInput ? pwdInput.value : '';
        var emailValid = emailVal.indexOf('@') !== -1
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)
          : /^[a-zA-Z0-9._-]{3,30}$/.test(emailVal);
        var pwdHasValue = pwdVal.trim().length > 0;
        var pwdValid = pwdHasValue && pwdVal.length >= MIN_PASSWORD_LENGTH;

        if (emailInput) {
          emailInput.setAttribute('aria-invalid', String(!emailValid));
          emailInput.classList.toggle('is-invalid', !emailValid);
        }
        if (pwdInput) {
          pwdInput.setAttribute('aria-invalid', String(!pwdValid));
          pwdInput.classList.toggle('is-invalid', !pwdValid);
        }
        if (emailErr) emailErr.classList.toggle('hidden', emailValid);
        if (pwdErr) {
          pwdErr.textContent = pwdHasValue
            ? 'Password must be at least ' + MIN_PASSWORD_LENGTH + ' characters.'
            : 'Please enter your password.';
          pwdErr.classList.toggle('hidden', pwdValid);
        }
        if (failedBanner) failedBanner.classList.add('hidden');

        if (!emailValid || !pwdValid) {
          return;
        }

        var credentials = window.CineBookData &&
          typeof window.CineBookData.getDemoOwnerCredentials === 'function'
          ? window.CineBookData.getDemoOwnerCredentials()
          : null;
        if (!credentials) {
          if (failedBanner) {
            failedBanner.querySelector('p').textContent = 'Demo credentials are unavailable in this browser.';
            failedBanner.classList.remove('hidden');
          }
          return;
        }

        // Client-side demo credentials are not real authentication.
        var identifier = emailVal.toLowerCase();
        var matchesIdentifier = identifier === credentials.email.toLowerCase() ||
          identifier === credentials.username.toLowerCase();
        if (!matchesIdentifier || pwdVal !== credentials.password) {
          if (failedBanner) {
            failedBanner.querySelector('p').textContent = 'Invalid demo credentials. Check the email or username and password shown below.';
            failedBanner.classList.remove('hidden');
          }
          return;
        }

        var saved = window.CineBookData.saveOwnerSession({ loggedIn: true, email: credentials.email });
        if (!saved) {
          if (failedBanner) {
            failedBanner.querySelector('p').textContent = 'Could not save the demo login in this browser. Check LocalStorage and try again.';
            failedBanner.classList.remove('hidden');
          }
          return;
        }

        window.location.href = 'owner-home.html';
      });
    }

    if (failedBanner) {
      [emailInput, pwdInput].forEach(function (input) {
        if (input) {
          input.addEventListener('input', function () {
            failedBanner.classList.add('hidden');
          });
        }
      });
    }
  });
})();
