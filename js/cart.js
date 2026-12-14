/**
 * GREEN HAVEN — Shopping Cart Management (localStorage)
 */

window.GreenHavenCart = {
  KEY: 'gh_cart',

  getItems() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  add(productId, quantity = 1) {
    const items = this.getItems();
    const existing = items.find((i) => i.id === productId);
    if (existing) {
      existing.qty += quantity;
    } else {
      items.push({ id: productId, qty: quantity });
    }
    this.saveItems(items);
    const product = window.GreenHavenData.getById(productId);
    this.showToast(`${product.name} added to your bag.`);
  },

  updateQty(productId, delta) {
    const items = this.getItems();
    const target = items.find((i) => i.id === productId);
    if (!target) return;
    target.qty += delta;
    const next = items.filter((i) => i.qty > 0);
    this.saveItems(next);
    this.renderCartPage();
  },

  remove(productId) {
    const next = this.getItems().filter((i) => i.id !== productId);
    this.saveItems(next);
    this.renderCartPage();
  },

  clear() {
    this.saveItems([]);
    this.renderCartPage();
  },

  getTotalCount() {
    return this.getItems().reduce((sum, item) => sum + item.qty, 0);
  },

  updateBadge() {
    const count = this.getTotalCount();
    document.querySelectorAll('.js-cart-count').forEach((el) => {
      el.textContent = String(count);
    });
  },

  showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2800);
  },

  renderCartPage() {
    const listEl = document.getElementById('cart-items-list');
    const summaryEl = document.getElementById('cart-summary-panel');
    if (!listEl || !summaryEl) return;

    const items = this.getItems();
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="care-card" style="text-align:center;padding:3rem;">
          <h3>Your botanical bag is empty</h3>
          <p style="margin:0.75rem 0 1.5rem;color:var(--text-muted);">Explore our indoor and outdoor greens to begin curating your space.</p>
          <a href="shop.html" class="btn btn-primary">Explore Collection</a>
        </div>
      `;
      summaryEl.innerHTML = `
        <h3>Bag Summary</h3>
        <div class="summary-line"><span>Subtotal</span><span>&#8377;0</span></div>
        <div class="summary-line"><span>Shipping Estimate</span><span>&#8377;0</span></div>
        <div class="summary-line summary-total"><span>Total</span><span>&#8377;0</span></div>
        <a href="shop.html" class="btn btn-outline" style="width:100%;margin-top:1.25rem;">Continue Shopping</a>
      `;
      return;
    }

    let subtotal = 0;
    listEl.innerHTML = items
      .map((entry) => {
        const p = window.GreenHavenData.getById(entry.id);
        const lineTotal = p.price * entry.qty;
        subtotal += lineTotal;
        return `
          <div class="cart-item-row">
            <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
            <div>
              <h3 class="serif-title" style="font-size:1.3rem;"><a href="product.html?id=${p.id}">${p.name}</a></h3>
              <p style="font-size:0.86rem;color:var(--text-muted);">${p.botanicalName} &bull; ${window.GreenHavenData.formatINR(p.price)} each</p>
              <div style="display:flex;align-items:center;gap:1rem;margin-top:0.75rem;flex-wrap:wrap;">
                <div class="qty-control">
                  <button type="button" class="js-qty-dec" data-id="${p.id}" aria-label="Decrease quantity">-</button>
                  <span>${entry.qty}</span>
                  <button type="button" class="js-qty-inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="link-arrow js-remove-cart" data-id="${p.id}">Remove</button>
              </div>
            </div>
            <strong style="color:var(--forest);font-size:1.08rem;">${window.GreenHavenData.formatINR(lineTotal)}</strong>
          </div>
        `;
      })
      .join('');

    const shipping = subtotal >= 1499 ? 0 : 99;
    const total = subtotal + shipping;

    summaryEl.innerHTML = `
      <h3>Bag Summary</h3>
      <div class="summary-line"><span>Subtotal</span><span>${window.GreenHavenData.formatINR(subtotal)}</span></div>
      <div class="summary-line"><span>Shipping Estimate</span><span>${shipping === 0 ? 'Free' : window.GreenHavenData.formatINR(shipping)}</span></div>
      <div class="summary-line summary-total"><span>Total Amount</span><span>${window.GreenHavenData.formatINR(total)}</span></div>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.75rem;">Complimentary botanical shipping on orders above &#8377;1,499.</p>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem;padding:0.75rem;background:#fff;border:1px solid var(--border);border-radius:8px;">
        Note: Green Haven is a static botanical storefront showcase. No live payment gateway is connected.
      </p>
      <div style="display:grid;gap:0.65rem;margin-top:1.25rem;">
        <a href="contact.html" class="btn btn-primary" style="width:100%;">Inquire About Order</a>
        <a href="shop.html" class="btn btn-outline" style="width:100%;">Continue Shopping</a>
        <button type="button" class="btn btn-soft btn-sm js-clear-cart" style="width:100%;">Clear Bag</button>
      </div>
    `;
  }
};

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.js-add-cart');
  if (addBtn) {
    const id = addBtn.dataset.id;
    const qtyInput = document.getElementById('detail-qty-value');
    const qty = addBtn.dataset.useDetailQty && qtyInput ? Number(qtyInput.textContent) : 1;
    window.GreenHavenCart.add(id, qty);
    return;
  }

  const incBtn = e.target.closest('.js-qty-inc');
  if (incBtn) {
    window.GreenHavenCart.updateQty(incBtn.dataset.id, 1);
    return;
  }

  const decBtn = e.target.closest('.js-qty-dec');
  if (decBtn) {
    window.GreenHavenCart.updateQty(decBtn.dataset.id, -1);
    return;
  }

  const remBtn = e.target.closest('.js-remove-cart');
  if (remBtn) {
    window.GreenHavenCart.remove(remBtn.dataset.id);
    return;
  }

  if (e.target.closest('.js-clear-cart')) {
    window.GreenHavenCart.clear();
  }
});
