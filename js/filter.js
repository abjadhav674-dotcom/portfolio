/**
 * filter.js — Accessible project filter
 * Updates aria-pressed, hides/shows items, announces results to screen readers
 */
(function () {
  'use strict';

  const buttons    = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.projects-grid li');
  const statusEl   = document.getElementById('filter-status');

  if (!buttons.length || !items.length) return;

  function filterProjects(category) {
    let visibleCount = 0;

    items.forEach(function (item) {
      const itemCat = item.getAttribute('data-category');
      const show    = category === 'all' || itemCat === category;
      item.hidden   = !show;
      if (show) visibleCount++;
    });

    // Announce result to screen readers
    if (statusEl) {
      const label = category === 'all' ? 'All categories' : category.replace('-', ' ');
      statusEl.textContent =
        visibleCount + ' project' + (visibleCount !== 1 ? 's' : '') +
        ' shown for: ' + label;
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Update pressed states
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.classList.remove('is-active');
      });
      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('is-active');

      filterProjects(btn.getAttribute('data-filter'));
    });
  });
})();
