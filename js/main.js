/**
 * GREEN HAVEN — Page Initializers, Shop Filters, Quick View, Product Details & Contact
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Botanical Loading Screen (Home Page)
  const loader = document.getElementById('gh-loader');
  if (loader) {
    if (sessionStorage.getItem('gh_loaded') === '1') {
      loader.remove();
    } else {
      sessionStorage.setItem('gh_loaded', '1');
      setTimeout(() => {
        loader.classList.add('is-done');
        setTimeout(() => loader.remove(), 700);
      }, 950);
    }
  }

  // 2. Scroll Reveal Observer
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  }

  // 3. Subtle Hero Parallax
  const heroImg = document.querySelector('.js-hero-parallax');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const offset = Math.min(36, window.scrollY * 0.08);
        heroImg.style.transform = `translateY(${offset}px) scale(1.03)`;
      },
      { passive: true }
    );
  }

  // 4. Home Page Dynamic Grids & Plant of the Day
  if (window.GREEN_HAVEN_PRODUCTS && window.GreenHavenData) {
    const products = window.GREEN_HAVEN_PRODUCTS;

    const potdEl = document.getElementById('plant-of-the-day');
    if (potdEl) {
      const dayIndex = new Date().getDate() % products.length;
      const p = products[dayIndex];
      potdEl.innerHTML = `
        <div class="potd-media">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
        </div>
        <div>
          <span class="eyebrow">Plant of the Day</span>
          <h2 class="serif-title" style="font-size:2.4rem;margin-bottom:0.5rem;">${p.name}</h2>
          <p style="font-style:italic;color:var(--text-muted);margin-bottom:1rem;">${p.botanicalName}</p>
          <p style="color:var(--text-muted);">${p.description}</p>
          <div class="potd-specs">
            <div><span>Sunlight</span><strong>${p.specs.sunlight}</strong></div>
            <div><span>Watering</span><strong>${p.specs.watering}</strong></div>
            <div><span>Difficulty</span><strong>${p.specs.difficulty}</strong></div>
          </div>
          <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
            <strong style="font-size:1.35rem;color:var(--forest);">${window.GreenHavenData.formatINR(p.price)}</strong>
            <button type="button" class="btn btn-primary js-add-cart" data-id="${p.id}">Add to Bag</button>
            <a href="product.html?id=${p.id}" class="link-arrow">Full Botanical Profile</a>
          </div>
        </div>
      `;
    }

    const bestEl = document.getElementById('home-bestsellers');
    if (bestEl) {
      bestEl.innerHTML = products
        .filter((p) => p.bestseller)
        .slice(0, 4)
        .map((p) => window.GreenHavenData.renderProductCard(p))
        .join('');
    }

    const indoorHomeEl = document.getElementById('home-indoor-preview');
    if (indoorHomeEl) {
      indoorHomeEl.innerHTML = products
        .filter((p) => p.environment === 'indoor')
        .slice(0, 4)
        .map((p) => window.GreenHavenData.renderProductCard(p))
        .join('');
    }

    const outdoorHomeEl = document.getElementById('home-outdoor-preview');
    if (outdoorHomeEl) {
      outdoorHomeEl.innerHTML = products
        .filter((p) => p.environment === 'outdoor')
        .slice(0, 4)
        .map((p) => window.GreenHavenData.renderProductCard(p))
        .join('');
    }
  }

  // 5. Shop All Plants Filtering, Sorting & Pagination
  const shopGrid = document.getElementById('shop-product-grid');
  if (shopGrid && window.GREEN_HAVEN_PRODUCTS) {
    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'All';
    let priceFilter = 'all';
    let sortBy = 'popular';
    let searchTerm = '';
    let visibleLimit = 12;

    const searchInput = document.getElementById('shop-search');
    const priceSelect = document.getElementById('shop-price-filter');
    const sortSelect = document.getElementById('shop-sort');
    const loadMoreBtn = document.getElementById('shop-load-more');
    const resultCountEl = document.getElementById('shop-result-count');
    const catButtons = document.querySelectorAll('.js-cat-pill');

    function syncCatButtons() {
      catButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.category === activeCategory);
      });
    }

    function renderShop() {
      let filtered = window.GREEN_HAVEN_PRODUCTS.filter((p) => {
        const catMatch = activeCategory === 'All' || p.categories.includes(activeCategory);
        const searchMatch =
          !searchTerm ||
          p.name.toLowerCase().includes(searchTerm) ||
          p.botanicalName.toLowerCase().includes(searchTerm) ||
          p.shortDesc.toLowerCase().includes(searchTerm);
        let priceMatch = true;
        if (priceFilter === 'under-400') priceMatch = p.price < 400;
        if (priceFilter === '400-800') priceMatch = p.price >= 400 && p.price <= 800;
        if (priceFilter === 'above-800') priceMatch = p.price > 800;
        return catMatch && searchMatch && priceMatch;
      });

      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else filtered.sort((a, b) => b.popularity - a.popularity);

      if (resultCountEl) {
        resultCountEl.textContent = `Showing ${Math.min(visibleLimit, filtered.length)} of ${filtered.length} plants`;
      }

      if (filtered.length === 0) {
        shopGrid.innerHTML =
          '<div class="care-card" style="grid-column:1/-1;text-align:center;"><h3>No plants match your filters</h3><p style="color:var(--text-muted);margin-top:0.5rem;">Try clearing your search or selecting another category.</p></div>';
      } else {
        shopGrid.innerHTML = filtered
          .slice(0, visibleLimit)
          .map((p) => window.GreenHavenData.renderProductCard(p))
          .join('');
      }

      if (loadMoreBtn) {
        loadMoreBtn.hidden = visibleLimit >= filtered.length;
      }
      if (window.GreenHavenWishlist) window.GreenHavenWishlist.syncUI();
      shopGrid.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    }

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        visibleLimit = 12;
        syncCatButtons();
        renderShop();
      });
    });

    searchInput?.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim().toLowerCase();
      renderShop();
    });
    priceSelect?.addEventListener('change', (e) => {
      priceFilter = e.target.value;
      renderShop();
    });
    sortSelect?.addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderShop();
    });
    loadMoreBtn?.addEventListener('click', () => {
      visibleLimit += 12;
      renderShop();
    });

    syncCatButtons();
    renderShop();
  }

  // 6. Indoor & Outdoor Dedicated Collection Filtering
  function setupEnvironmentPage(gridId, env) {
    const grid = document.getElementById(gridId);
    if (!grid || !window.GREEN_HAVEN_PRODUCTS) return;
    let sub = 'all';
    const buttons = document.querySelectorAll('.js-sub-filter');

    function render() {
      const list = window.GREEN_HAVEN_PRODUCTS.filter(
        (p) => p.environment === env && (sub === 'all' || p.subcollection === sub)
      );
      grid.innerHTML = list.map((p) => window.GreenHavenData.renderProductCard(p)).join('');
      grid.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
      if (window.GreenHavenWishlist) window.GreenHavenWishlist.syncUI();
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sub = btn.dataset.sub;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });
    render();
  }
  setupEnvironmentPage('indoor-collection-grid', 'indoor');
  setupEnvironmentPage('outdoor-collection-grid', 'outdoor');

  // 7. Product Detail Page Renderer
  const detailContainer = document.getElementById('product-detail-root');
  if (detailContainer && window.GREEN_HAVEN_PRODUCTS) {
    const id = new URLSearchParams(window.location.search).get('id') || 'monstera-deliciosa';
    const p = window.GreenHavenData.getById(id);
    const wishlisted = window.GreenHavenWishlist ? window.GreenHavenWishlist.has(p.id) : false;

    detailContainer.innerHTML = `
      <div>
        <div class="detail-main-img">
          <img id="detail-main-photo" src="${p.gallery[0]}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
        </div>
        <div class="detail-thumbs">
          ${p.gallery
            .map(
              (src, idx) => `
            <button type="button" class="detail-thumb-btn ${idx === 0 ? 'is-active' : ''}" data-src="${src}">
              <img src="${src}" alt="${p.name} view ${idx + 1}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
            </button>
          `
            )
            .join('')}
        </div>
      </div>
      <div>
        <span class="eyebrow">${p.categories.join(' &bull; ')}</span>
        <h1 style="font-size:clamp(2.2rem,3.6vw,3rem);line-height:1.1;">${p.name}</h1>
        <p style="font-style:italic;color:var(--text-muted);margin:0.35rem 0 1rem;">${p.botanicalName} &bull; &#9733; ${p.rating.toFixed(1)}</p>
        <p style="font-size:1.6rem;font-weight:700;color:var(--forest);margin-bottom:1rem;">${window.GreenHavenData.formatINR(p.price)}</p>
        <p style="color:var(--text-muted);margin-bottom:1.5rem;">${p.description}</p>

        <div class="spec-grid">
          <div class="spec-box"><span>Sunlight</span><strong>${p.specs.sunlight}</strong></div>
          <div class="spec-box"><span>Watering</span><strong>${p.specs.watering}</strong></div>
          <div class="spec-box"><span>Soil Type</span><strong>${p.specs.soil}</strong></div>
          <div class="spec-box"><span>Difficulty</span><strong>${p.specs.difficulty}</strong></div>
          <div class="spec-box" style="grid-column:1/-1;"><span>Plant Size &amp; Pot</span><strong>${p.specs.size}</strong></div>
        </div>

        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:1.5rem;">
          <div class="qty-control">
            <button type="button" id="detail-qty-dec" aria-label="Decrease quantity">-</button>
            <span id="detail-qty-value">1</span>
            <button type="button" id="detail-qty-inc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary js-add-cart" data-id="${p.id}" data-use-detail-qty="1">Add to Bag</button>
          <button type="button" class="btn btn-outline js-wishlist-toggle ${wishlisted ? 'is-wishlisted' : ''}" data-id="${p.id}">
            &#9829; Save to Wishlist
          </button>
        </div>
      </div>
    `;

    // Gallery thumbnail switching
    detailContainer.querySelectorAll('.detail-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        detailContainer.querySelectorAll('.detail-thumb-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.getElementById('detail-main-photo').src = btn.dataset.src;
      });
    });

    // Quantity selector
    const qtyValEl = document.getElementById('detail-qty-value');
    document.getElementById('detail-qty-dec')?.addEventListener('click', () => {
      const current = Number(qtyValEl.textContent);
      if (current > 1) qtyValEl.textContent = String(current - 1);
    });
    document.getElementById('detail-qty-inc')?.addEventListener('click', () => {
      qtyValEl.textContent = String(Number(qtyValEl.textContent) + 1);
    });

    // Related Products
    const relatedEl = document.getElementById('related-products-grid');
    if (relatedEl) {
      const related = window.GREEN_HAVEN_PRODUCTS.filter((item) => item.id !== p.id).slice(0, 4);
      relatedEl.innerHTML = related.map((item) => window.GreenHavenData.renderProductCard(item)).join('');
      relatedEl.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    }
  }

  // 8. Quick View Modal
  const quickModal = document.getElementById('quick-view-modal');
  const quickBody = document.getElementById('quick-view-body');
  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.js-quick-view');
    if (qvBtn && quickModal && quickBody) {
      const p = window.GreenHavenData.getById(qvBtn.dataset.id);
      quickBody.innerHTML = `
        <div class="potd-media">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
        </div>
        <div>
          <span class="eyebrow">${p.categories[0]}</span>
          <h2 class="serif-title" style="font-size:2rem;">${p.name}</h2>
          <p style="font-style:italic;color:var(--text-muted);margin-bottom:0.75rem;">${p.botanicalName}</p>
          <strong style="font-size:1.35rem;color:var(--forest);">${window.GreenHavenData.formatINR(p.price)}</strong>
          <p style="color:var(--text-muted);margin-block:1rem;">${p.description}</p>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:1.25rem;">
            <strong>Light:</strong> ${p.specs.sunlight} &bull; <strong>Water:</strong> ${p.specs.watering}
          </p>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary js-add-cart" data-id="${p.id}">Add to Bag</button>
            <a href="product.html?id=${p.id}" class="btn btn-outline">View Details</a>
          </div>
        </div>
      `;
      quickModal.hidden = false;
    }

    if (e.target.id === 'quick-view-close' || e.target === quickModal) {
      if (quickModal) quickModal.hidden = true;
    }
  });

  // 9. Cart & Wishlist Page Init
  if (window.GreenHavenCart) window.GreenHavenCart.renderCartPage();
  if (window.GreenHavenWishlist) window.GreenHavenWishlist.renderWishlistPage();

  // 10. Contact Form Validation & FAQ Accordion
  const contactForm = document.getElementById('gh-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name');
      const email = document.getElementById('c-email');
      const subject = document.getElementById('c-subject');
      const message = document.getElementById('c-message');
      const status = document.getElementById('c-status');

      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      setErr('err-name', name.value.trim().length < 2 ? 'Please enter your full name.' : '');
      setErr('err-email', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? 'Please enter a valid email.' : '');
      setErr('err-subject', subject.value.trim().length < 3 ? 'Please enter a subject.' : '');
      setErr('err-message', message.value.trim().length < 10 ? 'Please write at least 10 characters.' : '');

      if (!valid) {
        status.style.color = 'var(--danger)';
        status.textContent = 'Please correct the highlighted fields.';
        return;
      }

      status.style.color = 'var(--forest)';
      status.textContent = `Thank you, ${name.value.trim()}. Your botanical inquiry has been recorded.`;
      contactForm.reset();
    });
  }

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
    });
  });
});
