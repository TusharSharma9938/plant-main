/**
 * GREEN HAVEN — Navigation, Search Overlay, Back-to-Top & Newsletter
 */

document.addEventListener('DOMContentLoaded', () => {
  // Sync counters immediately
  if (window.GreenHavenCart) window.GreenHavenCart.updateBadge();
  if (window.GreenHavenWishlist) window.GreenHavenWishlist.syncUI();

  // Highlight active navigation link based on filename
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Mobile dropdown toggle
  document.querySelectorAll('.has-dropdown > .nav-link').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        trigger.parentElement.classList.toggle('is-open');
      }
    });
  });

  // Search Modal Overlay
  const searchOpenBtn = document.getElementById('search-open-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('global-search-results');

  function renderSearchResults(query) {
    if (!searchResults || !window.GREEN_HAVEN_PRODUCTS) return;
    const q = query.trim().toLowerCase();
    const matches = window.GREEN_HAVEN_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    ).slice(0, 6);

    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="color:var(--text-muted);padding:0.5rem;">No matching plants found.</p>';
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (p) => `
      <a href="product.html?id=${p.id}" class="search-result-item">
        <div class="search-result-left">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
          <div>
            <strong>${p.name}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${p.categories[0]}</div>
          </div>
        </div>
        <strong style="color:var(--forest);">${window.GreenHavenData.formatINR(p.price)}</strong>
      </a>
    `
      )
      .join('');
  }

  if (searchOpenBtn && searchOverlay) {
    searchOpenBtn.addEventListener('click', () => {
      searchOverlay.hidden = false;
      renderSearchResults('');
      searchInput?.focus();
    });
    searchCloseBtn?.addEventListener('click', () => {
      searchOverlay.hidden = true;
    });
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) searchOverlay.hidden = true;
    });
    searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  // Back to Top Button
  const backTopBtn = document.getElementById('back-to-top');
  if (backTopBtn) {
    window.addEventListener('scroll', () => {
      backTopBtn.classList.toggle('is-visible', window.scrollY > 420);
    });
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Newsletter Subscription (Demo localStorage storage)
  document.querySelectorAll('.js-newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const feedback = form.parentElement.querySelector('.js-newsletter-msg');
      const email = input ? input.value.trim() : '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        if (feedback) {
          feedback.style.color = 'var(--danger)';
          feedback.textContent = 'Please enter a valid email address.';
        }
        return;
      }

      const list = JSON.parse(localStorage.getItem('gh_newsletter') || '[]');
      if (!list.includes(email)) list.push(email);
      localStorage.setItem('gh_newsletter', JSON.stringify(list));

      if (feedback) {
        feedback.style.color = 'var(--forest)';
        feedback.textContent = 'Subscribed to Green Haven seasonal notes (saved locally as a demo).';
      }
      form.reset();
    });
  });

  // Escape key closes modals/menus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (searchOverlay) searchOverlay.hidden = true;
      const quickModal = document.getElementById('quick-view-modal');
      if (quickModal) quickModal.hidden = true;
      if (mainNav) mainNav.classList.remove('is-open');
    }
  });
});
