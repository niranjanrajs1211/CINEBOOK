/**
 * CineBook About & Contact Page Script
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var minMessageLength = 10;
    var form = document.getElementById('contact-form');
    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var msgInput = document.getElementById('contact-message');
    var errName = document.getElementById('error-name');
    var errEmail = document.getElementById('error-email');
    var errMsg = document.getElementById('error-message');
    var successBox = document.getElementById('contact-success');

    if (form) {
      // Static demo only: form validation runs locally and never sends contact data.
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameVal = nameInput.value.trim();
        var emailVal = emailInput.value.trim();
        var msgVal = msgInput.value.trim();

        var nameOk = nameVal.length > 0;
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        var msgOk = msgVal.length >= minMessageLength;

        errName.classList.toggle('hidden', nameOk);
        nameInput.classList.toggle('is-invalid', !nameOk);
        nameInput.setAttribute('aria-invalid', String(!nameOk));
        errEmail.classList.toggle('hidden', emailOk);
        emailInput.classList.toggle('is-invalid', !emailOk);
        emailInput.setAttribute('aria-invalid', String(!emailOk));
        errMsg.classList.toggle('hidden', msgOk);
        msgInput.classList.toggle('is-invalid', !msgOk);
        msgInput.setAttribute('aria-invalid', String(!msgOk));

        if (nameOk && emailOk && msgOk) {
          successBox.classList.remove('hidden');
          form.reset();
          if (window.CineBookCommon) {
            window.CineBookCommon.showToast('This static demo does not send or store messages.', 'info');
          }
        } else {
          successBox.classList.add('hidden');
        }
      });
    }

    var faqTriggers = document.querySelectorAll('.faq-trigger');
    faqTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var shouldExpand = btn.getAttribute('aria-expanded') !== 'true';
        faqTriggers.forEach(function (trigger) {
          var isExpanded = trigger === btn && shouldExpand;
          var panel = document.getElementById(trigger.getAttribute('aria-controls'));
          var icon = trigger.querySelector('.faq-icon');

          trigger.setAttribute('aria-expanded', String(isExpanded));
          if (panel) panel.classList.toggle('hidden', !isExpanded);
          if (icon) icon.textContent = isExpanded ? 'expand_less' : 'expand_more';
        });
      });
    });
  });
})();
