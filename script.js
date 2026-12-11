/* ==========================================================
   GreenLeaf Nursery — Shared Multi-Page Script
   ========================================================== */

(function () {
  "use strict";

  const CART_STORAGE_KEY = "greenleaf_cart_v1";
  const FREE_DELIVERY_THRESHOLD = 799;
  const DELIVERY_FEE = 79;

  // Add reveal-ready immediately so scroll animations degrade gracefully if JS is off
  document.documentElement.classList.add("reveal-ready");

  // Resilient botanical fallback SVG if an external photo fails offline
  const FALLBACK_PLANT_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<rect width="400" height="300" fill="#eef6ef"/>' +
        '<path d="M200 230 C200 170 200 130 200 100" stroke="#1b4d3e" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<path d="M200 165 C150 155 130 115 165 95 C195 100 205 135 200 165Z" fill="#43a047"/>' +
        '<path d="M200 140 C250 130 270 90 235 70 C205 75 195 110 200 140Z" fill="#2e7d32"/>' +
        '<path d="M165 225 L235 225 L224 270 L176 270 Z" fill="#c86d44"/>' +
      "</svg>"
    );

  document.addEventListener(
    "error",
    function (event) {
      const target = event.target;
      if (target && target.tagName === "IMG" && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = "1";
        target.src = FALLBACK_PLANT_SVG;
      }
    },
    true
  );

  /* -----------------------------
     Cart Storage Helpers
  ----------------------------- */
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      // Ignore storage quota errors in restricted modes
    }
  }

  function getCartCount(cart) {
    return cart.reduce(function (sum, item) {
      return sum + (Number(item.qty) || 1);
    }, 0);
  }

  function getCartSubtotal(cart) {
    return cart.reduce(function (sum, item) {
      return sum + (Number(item.price) || 0) * (Number(item.qty) || 1);
    }, 0);
  }

  function formatRupees(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  /* -----------------------------
     Toast Notification
  ----------------------------- */
  let toastTimer = null;
  function ensureToastElement() {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    return toast;
  }

  function showToast(message, showCartLink) {
    const toast = ensureToastElement();
    toast.innerHTML = "";

    const msgSpan = document.createElement("span");
    msgSpan.textContent = message;
    toast.appendChild(msgSpan);

    if (showCartLink) {
      const link = document.createElement("a");
      link.href = "cart.html";
      link.textContent = "View Cart";
      toast.appendChild(link);
    }

    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2800);
  }

  /* -----------------------------
     Cart UI Sync Across Pages
  ----------------------------- */
  function popCartBadge() {
    const badge = document.querySelector(".cart-badge");
    if (!badge) return;
    badge.classList.remove("pop");
    void badge.offsetWidth; // restart animation cleanly
    badge.classList.add("pop");
  }

  function addPlantToCart(name, price, img) {
    const cart = loadCart();
    const existing = cart.find(function (item) {
      return item.name === name;
    });

    if (existing) {
      existing.qty += 1;
      if (img && !existing.img) existing.img = img;
    } else {
      cart.push({
        name: name,
        price: Number(price),
        qty: 1,
        img: img || ""
      });
    }

    saveCart(cart);
    syncCartUI();
    popCartBadge();
    showToast("Added " + name + " to your cart", true);
  }

  function syncCartUI() {
    const cart = loadCart();
    const count = getCartCount(cart);
    const subtotal = getCartSubtotal(cart);

    // Navbar count badge
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) {
      cartCountEl.textContent = count;
    }

    // Inline summary box (if present on index/plants page)
    const inlineCountEl = document.getElementById("cart-items-count");
    const inlineTotalEl = document.getElementById("cart-total");
    const inlineItemsEl = document.getElementById("cart-items");

    if (inlineCountEl) inlineCountEl.textContent = count;
    if (inlineTotalEl) inlineTotalEl.textContent = formatRupees(subtotal);
    if (inlineItemsEl) {
      if (cart.length === 0) {
        inlineItemsEl.textContent = "No plants added yet.";
      } else {
        inlineItemsEl.textContent =
          "In cart: " +
          cart
            .map(function (item) {
              return item.name + (item.qty > 1 ? " ×" + item.qty : "");
            })
            .join(", ");
      }
    }

    // Full cart page rendering (if on cart.html)
    renderCartPage(cart);
  }

  function renderCartPage(cart) {
    const listContainer = document.getElementById("cart-page-list");
    if (!listContainer) return;

    const count = getCartCount(cart);
    const subtotal = getCartSubtotal(cart);
    const delivery = count === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const grandTotal = subtotal + delivery;

    const summaryItems = document.getElementById("summary-items");
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryDelivery = document.getElementById("summary-delivery");
    const summaryTotal = document.getElementById("summary-total");
    const meterFill = document.getElementById("delivery-meter-fill");
    const meterText = document.getElementById("delivery-meter-text");
    const checkoutBtn = document.getElementById("checkout-btn");

    if (summaryItems) summaryItems.textContent = count;
    if (summarySubtotal) summarySubtotal.textContent = formatRupees(subtotal);
    if (summaryDelivery) {
      summaryDelivery.textContent =
        count === 0 ? "₹0" : delivery === 0 ? "Free" : formatRupees(delivery);
    }
    if (summaryTotal) summaryTotal.textContent = formatRupees(grandTotal);

    if (meterFill && meterText) {
      const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
      meterFill.style.width = pct + "%";
      if (count === 0) {
        meterText.textContent =
          "Add plants worth " + formatRupees(FREE_DELIVERY_THRESHOLD) + " or more for free delivery.";
      } else if (subtotal >= FREE_DELIVERY_THRESHOLD) {
        meterText.textContent = "Awesome! Your order qualifies for Free Doorstep Delivery.";
      } else {
        const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
        meterText.textContent =
          "Add " + formatRupees(remaining) + " more to unlock Free Doorstep Delivery!";
      }
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = count === 0;
      checkoutBtn.style.opacity = count === 0 ? "0.55" : "1";
      checkoutBtn.style.cursor = count === 0 ? "not-allowed" : "pointer";
    }

    listContainer.innerHTML = "";

    if (cart.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.style.textAlign = "center";
      emptyBox.style.padding = "34px 12px";
      emptyBox.innerHTML =
        '<p style="font-size: 40px; margin-bottom: 10px;">🪴</p>' +
        '<h3 style="margin-bottom: 8px;">Your plant cart is empty</h3>' +
        '<p style="color: var(--text-muted); margin-bottom: 18px;">Explore our indoor collection to bring fresh greenery home.</p>' +
        '<a href="plants.html" class="btn">Browse Plants</a>';
      listContainer.appendChild(emptyBox);
      return;
    }

    cart.forEach(function (item, index) {
      const row = document.createElement("div");
      row.className = "cart-row";

      const img = document.createElement("img");
      img.src = item.img || FALLBACK_PLANT_SVG;
      img.alt = item.name;

      const info = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = item.name;
      title.style.fontSize = "18px";
      title.style.marginBottom = "4px";
      const unitPrice = document.createElement("p");
      unitPrice.style.color = "var(--text-muted)";
      unitPrice.style.fontSize = "14px";
      unitPrice.textContent = formatRupees(item.price) + " each";
      info.appendChild(title);
      info.appendChild(unitPrice);

      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.setAttribute("aria-label", "Decrease quantity for " + item.name);
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", function () {
        const current = loadCart();
        if (!current[index]) return;
        if (current[index].qty > 1) {
          current[index].qty -= 1;
        } else {
          current.splice(index, 1);
        }
        saveCart(current);
        syncCartUI();
      });

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-val";
      qtyVal.textContent = item.qty;

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.setAttribute("aria-label", "Increase quantity for " + item.name);
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", function () {
        const current = loadCart();
        if (!current[index]) return;
        current[index].qty += 1;
        saveCart(current);
        syncCartUI();
      });

      stepper.appendChild(minusBtn);
      stepper.appendChild(qtyVal);
      stepper.appendChild(plusBtn);

      const rightWrap = document.createElement("div");
      rightWrap.style.display = "flex";
      rightWrap.style.alignItems = "center";
      rightWrap.style.gap = "12px";

      const lineTotal = document.createElement("strong");
      lineTotal.style.color = "var(--forest)";
      lineTotal.textContent = formatRupees(item.price * item.qty);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-item-btn";
      removeBtn.setAttribute("aria-label", "Remove " + item.name);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", function () {
        const current = loadCart();
        current.splice(index, 1);
        saveCart(current);
        syncCartUI();
        showToast("Removed " + item.name + " from cart", false);
      });

      rightWrap.appendChild(lineTotal);
      rightWrap.appendChild(removeBtn);

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(stepper);
      row.appendChild(rightWrap);
      listContainer.appendChild(row);
    });
  }

  /* -----------------------------
     Scroll Progress & Navbar
  ----------------------------- */
  function initNavigationAndScroll() {
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const navbar = document.querySelector(".navbar");
    const progressBar = document.getElementById("scroll-progress");

    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("show");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
          navLinks.classList.remove("show");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    function updateScrollEffects() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 16);
      }
      if (progressBar) {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
      }
    }

    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    updateScrollEffects();
  }

  /* -----------------------------
     Scroll Reveal & Stat Counters
  ----------------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    const target = Number(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (!Number.isFinite(target)) return;

    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString("en-IN") + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* -----------------------------
     Add to Cart & Clear Cart Hooks
  ----------------------------- */
  function initCartButtons() {
    document.addEventListener("click", function (event) {
      const btn = event.target.closest(".add-btn");
      if (!btn) return;

      const name = btn.getAttribute("data-name");
      const price = btn.getAttribute("data-price");
      let img = btn.getAttribute("data-img");

      if (!img) {
        const card = btn.closest(".plant-card");
        const cardImg = card ? card.querySelector("img") : null;
        if (cardImg) img = cardImg.getAttribute("src");
      }

      if (!name || !price) return;

      addPlantToCart(name, price, img);

      const originalText = btn.dataset.originalText || btn.textContent;
      btn.dataset.originalText = originalText;
      btn.textContent = "✓ Added";
      btn.classList.add("is-added");
      setTimeout(function () {
        btn.textContent = originalText;
        btn.classList.remove("is-added");
      }, 1150);
    });

    const clearCartBtn = document.getElementById("clear-cart");
    const confirmationBox = document.getElementById("order-confirmation");
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", function () {
        saveCart([]);
        syncCartUI();
        if (confirmationBox) confirmationBox.classList.remove("show");
        showToast("Cart cleared", false);
      });
    }

    const checkoutBtn = document.getElementById("checkout-btn");
    const orderIdEl = document.getElementById("order-id");
    if (checkoutBtn && confirmationBox) {
      checkoutBtn.addEventListener("click", function () {
        const cart = loadCart();
        if (cart.length === 0) return;

        const orderCode = "GL-" + Math.floor(100000 + Math.random() * 900000);
        if (orderIdEl) orderIdEl.textContent = orderCode;
        saveCart([]);
        syncCartUI();
        confirmationBox.classList.add("show");
        showToast("Order " + orderCode + " placed successfully!", false);
      });
    }
  }

  /* -----------------------------
     Plants Catalog Filter / Search / Sort / Modal
  ----------------------------- */
  function initCatalogPage() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const filterPills = document.querySelectorAll(".filter-pill");
    const searchInput = document.getElementById("plant-search");
    const sortSelect = document.getElementById("plant-sort");
    const emptyMsg = document.getElementById("empty-catalog-msg");
    const resetBtn = document.getElementById("reset-filters");

    const cards = Array.from(grid.querySelectorAll(".plant-card"));
    cards.forEach(function (card, idx) {
      card.dataset.order = String(idx);
    });

    let activeCategory = "all";

    function applyCatalogFilters() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const sortMode = sortSelect ? sortSelect.value : "featured";

      // Sort cards in DOM
      const sorted = cards.slice().sort(function (a, b) {
        if (sortMode === "price-asc") {
          return Number(a.dataset.price) - Number(b.dataset.price);
        }
        if (sortMode === "price-desc") {
          return Number(b.dataset.price) - Number(a.dataset.price);
        }
        return Number(a.dataset.order) - Number(b.dataset.order);
      });

      sorted.forEach(function (card) {
        grid.appendChild(card);
      });

      let visibleCount = 0;
      sorted.forEach(function (card) {
        const cats = (card.getAttribute("data-category") || "").toLowerCase();
        const text = card.textContent.toLowerCase();

        const matchesCategory = activeCategory === "all" || cats.indexOf(activeCategory) !== -1;
        const matchesQuery = query === "" || text.indexOf(query) !== -1;

        if (matchesCategory && matchesQuery) {
          card.classList.remove("is-hidden");
          card.classList.add("is-visible");
          card.classList.remove("is-filtered-in");
          void card.offsetWidth;
          card.classList.add("is-filtered-in");
          visibleCount += 1;
        } else {
          card.classList.add("is-hidden");
          card.classList.remove("is-filtered-in");
        }
      });

      if (emptyMsg) {
        emptyMsg.classList.toggle("show", visibleCount === 0);
      }
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        filterPills.forEach(function (p) {
          p.classList.remove("active");
        });
        pill.classList.add("active");
        activeCategory = pill.getAttribute("data-filter") || "all";
        applyCatalogFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyCatalogFilters);
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", applyCatalogFilters);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeCategory = "all";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "featured";
        filterPills.forEach(function (p) {
          p.classList.toggle("active", p.getAttribute("data-filter") === "all");
        });
        applyCatalogFilters();
      });
    }

    // Quick Care Info Modal
    const modalBackdrop = document.getElementById("plant-modal");
    if (modalBackdrop) {
      const modalImg = document.getElementById("modal-img");
      const modalTitle = document.getElementById("modal-title");
      const modalPrice = document.getElementById("modal-price");
      const modalDesc = document.getElementById("modal-desc");
      const modalLight = document.getElementById("modal-light");
      const modalWater = document.getElementById("modal-water");
      const modalSoil = document.getElementById("modal-soil");
      const modalAddBtn = document.getElementById("modal-add-btn");
      const modalCloseBtn = document.getElementById("modal-close-btn");

      function closeModal() {
        modalBackdrop.classList.remove("open");
        modalBackdrop.setAttribute("aria-hidden", "true");
      }

      document.addEventListener("click", function (event) {
        const infoBtn = event.target.closest(".info-btn");
        if (!infoBtn) return;

        const card = infoBtn.closest(".plant-card");
        if (!card) return;

        const name = card.getAttribute("data-name") || "";
        const price = card.getAttribute("data-price") || "0";
        const imgEl = card.querySelector("img");
        const imgSrc = imgEl ? imgEl.getAttribute("src") : "";
        const descEl = card.querySelector(".plant-desc");

        if (modalImg) {
          modalImg.src = imgSrc;
          modalImg.alt = name;
        }
        if (modalTitle) modalTitle.textContent = name;
        if (modalPrice) modalPrice.textContent = formatRupees(price);
        if (modalDesc) modalDesc.textContent = descEl ? descEl.textContent : "";
        if (modalLight) modalLight.textContent = card.getAttribute("data-light") || "Bright indirect";
        if (modalWater) modalWater.textContent = card.getAttribute("data-water") || "1–2× weekly";
        if (modalSoil) modalSoil.textContent = card.getAttribute("data-soil") || "Well-draining mix";

        if (modalAddBtn) {
          modalAddBtn.setAttribute("data-name", name);
          modalAddBtn.setAttribute("data-price", price);
          modalAddBtn.setAttribute("data-img", imgSrc);
        }

        modalBackdrop.classList.add("open");
        modalBackdrop.setAttribute("aria-hidden", "false");
      });

      if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
      modalBackdrop.addEventListener("click", function (event) {
        if (event.target === modalBackdrop) closeModal();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modalBackdrop.classList.contains("open")) {
          closeModal();
        }
      });
    }
  }

  /* -----------------------------
     Care Guide Tabs & FAQ Accordions
  ----------------------------- */
  function initTabsAndAccordions() {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    if (tabButtons.length && tabPanels.length) {
      tabButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("data-tab");

          tabButtons.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });

          tabPanels.forEach(function (panel) {
            panel.classList.toggle("active", panel.id === targetId);
          });
        });
      });
    }

    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const item = trigger.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("open");
        item.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  /* -----------------------------
     Contact Form Validation
  ----------------------------- */
  function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const formMsg = document.getElementById("form-msg");
    if (!contactForm || !formMsg) return;

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameEl = document.getElementById("name");
      const emailEl = document.getElementById("email");
      const topicEl = document.getElementById("topic");
      const messageEl = document.getElementById("message");

      const name = nameEl ? nameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const topic = topicEl ? topicEl.value : "General Inquiry";
      const message = messageEl ? messageEl.value.trim() : "";

      function triggerError(text, focusEl) {
        formMsg.style.color = "#b42318";
        formMsg.textContent = text;
        contactForm.classList.remove("shake");
        void contactForm.offsetWidth;
        contactForm.classList.add("shake");
        if (focusEl) focusEl.focus();
      }

      if (name === "" || email === "" || message === "") {
        const firstMissing = !name ? nameEl : !email ? emailEl : messageEl;
        triggerError("Please fill in your name, email, and message.", firstMissing);
        return;
      }

      if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        triggerError("Please enter a valid email address.", emailEl);
        return;
      }

      formMsg.style.color = "#1b4d3e";
      formMsg.textContent =
        "Thank you, " +
        name +
        "! Your " +
        topic.toLowerCase() +
        " message has been received. We'll reply soon.";
      contactForm.reset();
    });
  }

  /* -----------------------------
     Boot Everything
  ----------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavigationAndScroll();
    initScrollReveal();
    initCounters();
    initCartButtons();
    initCatalogPage();
    initTabsAndAccordions();
    initContactForm();
    syncCartUI();
  });
})();
