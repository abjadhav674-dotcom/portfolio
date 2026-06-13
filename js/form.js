/**
 * form.js — Accessible contact form validation
 *
 * Features:
 * - Client-side validation with inline errors
 * - Error summary with anchor links for keyboard users
 * - aria-describedby linking inputs to errors
 * - Announces success/failure via aria-live regions
 * - Honeypot spam check
 * - Disables submit during submission
 */
(function () {
  'use strict';

  const form         = document.getElementById('contact-form');
  const successEl    = document.getElementById('form-success');
  const summaryEl    = document.getElementById('error-summary');
  const errorList    = document.getElementById('error-list');
  const submitBtn    = document.getElementById('submit-btn');

  if (!form) return;

  // ── Validation rules ────────────────────────────────────
  const rules = [
    {
      id:      'name',
      fieldId: 'field-name',
      errorId: 'name-error',
      validate: function (v) {
        if (!v.trim()) return 'Full name is required.';
        if (v.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
        return null;
      }
    },
    {
      id:      'email',
      fieldId: 'field-email',
      errorId: 'email-error',
      validate: function (v) {
        if (!v.trim()) return 'Email address is required.';
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(v)) return 'Please enter a valid email address (e.g. jane@example.com).';
        return null;
      }
    },
    {
      id:      'project-type',
      fieldId: 'field-type',
      errorId: 'type-error',
      validate: function (v) {
        if (!v) return 'Please select what you need help with.';
        return null;
      }
    },
    {
      id:      'message',
      fieldId: 'field-message',
      errorId: 'message-error',
      validate: function (v) {
        if (!v.trim()) return 'A message is required.';
        if (v.trim().length < 20) return 'Your message must be at least 20 characters.';
        return null;
      }
    }
  ];

  // ── Helpers ──────────────────────────────────────────────
  function setFieldError(rule, message) {
    const field = document.getElementById(rule.fieldId);
    const error = document.getElementById(rule.errorId);
    const input = document.getElementById(rule.id);
    if (!field || !error || !input) return;
    field.classList.add('has-error');
    error.textContent = message;
    error.style.display = 'block';
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(rule) {
    const field = document.getElementById(rule.fieldId);
    const error = document.getElementById(rule.errorId);
    const input = document.getElementById(rule.id);
    if (!field || !error || !input) return;
    field.classList.remove('has-error');
    error.textContent = '';
    error.style.display = 'none';
    input.removeAttribute('aria-invalid');
  }

  function clearAllErrors() {
    rules.forEach(clearFieldError);
    summaryEl.hidden = true;
    errorList.innerHTML = '';
  }

  function showErrorSummary(errors) {
    errorList.innerHTML = '';
    errors.forEach(function (err) {
      const li = document.createElement('li');
      const a  = document.createElement('a');
      a.href          = '#' + err.id;
      a.textContent   = err.message;
      li.appendChild(a);
      errorList.appendChild(li);
    });
    summaryEl.hidden = false;
    summaryEl.focus();
  }

  // ── Live per-field validation (on blur) ──────────────────
  rules.forEach(function (rule) {
    const input = document.getElementById(rule.id);
    if (!input) return;
    input.addEventListener('blur', function () {
      const error = rule.validate(input.value);
      if (error) {
        setFieldError(rule, error);
      } else {
        clearFieldError(rule);
      }
    });
  });

  // ── Submit handler ───────────────────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    clearAllErrors();

    // Honeypot check
    const honeypot = form.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) return; // bot — silently exit

    // Validate all fields
    const errors = [];
    rules.forEach(function (rule) {
      const input = document.getElementById(rule.id);
      if (!input) return;
      const message = rule.validate(input.value);
      if (message) {
        setFieldError(rule, message);
        errors.push({ id: rule.id, message: message });
      }
    });

    if (errors.length > 0) {
      showErrorSummary(errors);
      return;
    }

    // Disable submit + show loading
    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-label').hidden = true;
    submitBtn.querySelector('.btn-loading').hidden = false;

    // Simulate async submission (replace with real fetch in production)
    setTimeout(function () {
      form.hidden = true;
      successEl.hidden = false;
      successEl.focus();

      submitBtn.removeAttribute('aria-busy');
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-label').hidden = false;
      submitBtn.querySelector('.btn-loading').hidden = true;
    }, 1200);
  });

})();
