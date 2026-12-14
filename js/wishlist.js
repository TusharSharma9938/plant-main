/**
 * GREEN HAVEN — Wishlist Management (localStorage)
 */

window.GreenHavenWishlist = {
  KEY: 'gh_wishlist',

  getIds() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveIds(ids) {
    localStorage.setItem(this.KEY, JSON.stringify(ids));
    this.syncUI();
  },

  has(id) {
    return this.getIds().includes(id);
  },

  toggle(id) {
    const ids = this.getIds();
    const exists = ids.includes(id);
    const next = exists ? ids.filter((item) => item !== id) : [...ids, id];
    this.saveIds(next);
    const product = window.GreenHavenData.getById(id);
    if (window.GreenHavenCart) {
      window.GreenHavenCart.showToast(
        exists ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`
      );
    }
    this.renderWishlistPage();
  },

  remove(id) {
    const next = this.getIds().filter((item) => item !== id);
    this.saveIds(next);
    this.renderWishlistPage();
  },

  syncUI() {
    const ids = this.getIds();
    document.querySelectorAll('.js-wishlist-count').forEach((el) => {
      el.textContent = String(ids.length);
    });
    document.querySelectorAll('.js-wishlist-toggle').forEach((btn) => {
      btn.classList.toggle('is-wishlisted', ids.includes(btn.dataset.id));
    });
  },

  renderWishlistPage() {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;
    const ids = this.getIds();

    if (ids.length === 0) {
      grid.innerHTML = `
        <div class="care-card" style="grid-column:1/-1;text-align:center;padding:3rem;">
          <h3>Your wishlist is waiting for its first plant</h3>
          <p style="margin:0.75rem 0 1.5rem;color:var(--text-muted);">Tap the heart icon on any plant in our shop to bookmark favorites here.</p>
          <a href="shop.html" class="btn btn-primary">Browse Plant Collection</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = ids
      .map((id) => {
        const p = window.GreenHavenData.getById(id);
        return `
          <article class="product-card">
            <div class="product-thumb">
              <a href="product.html?id=${p.id}">
                <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
              </a>
            </div>
            <div class="product-body">
              <div class="product-meta-top">
                <span>${p.categories[0]}</span>
                <span class="product-rating">&#9733; ${p.rating.toFixed(1)}</span>
              </div>
              <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
              <p class="product-short">${p.shortDesc}</p>
              <div class="product-bottom">
                <span class="product-price">${window.GreenHavenData.formatINR(p.price)}</span>
                <div style="display:flex;gap:0.45rem;">
                  <button type="button" class="btn btn-primary btn-sm js-add-cart" data-id="${p.id}">Add to Bag</button>
                  <button type="button" class="btn btn-soft btn-sm js-remove-wishlist" data-id="${p.id}">Remove</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }
};

document.addEventListener('click', (e) => {
  const toggleBtn = e.target.closest('.js-wishlist-toggle');
  if (toggleBtn) {
    window.GreenHavenWishlist.toggle(toggleBtn.dataset.id);
    return;
  }

  const removeBtn = e.target.closest('.js-remove-wishlist');
  if (removeBtn) {
    window.GreenHavenWishlist.remove(removeBtn.dataset.id);
  }
});
