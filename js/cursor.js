/**
 * GREEN HAVEN — Custom Miniature Plant Cutter / Pruning Shear Cursor
 */

(function initBotanicalCursor() {
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || reducedMotion) return;

  const cursor = document.createElement('div');
  cursor.className = 'gh-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `
    <svg viewBox="0 0 40 40" fill="none">
      <g class="shear-blade-left">
        <path d="M18 19L31 5c2 4 1 10-4 14l-7 4" stroke="#244C35" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="#E6EDE2"/>
        <path d="M19 22c-3 5-5 10-3 13 2 2 5 0 4-4" stroke="#244C35" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <g class="shear-blade-right">
        <path d="M22 19L9 5C7 9 8 15 13 19l7 4" stroke="#244C35" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="#A5B99B"/>
        <path d="M21 22c3 5 5 10 3 13-2 2-5 0-4-4" stroke="#244C35" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <circle cx="20" cy="20" r="2.3" fill="#244C35"/>
    </svg>
  `;

  const ring = document.createElement('div');
  ring.className = 'gh-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  document.body.classList.add('gh-custom-cursor');
  document.body.appendChild(ring);
  document.body.appendChild(cursor);

  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let ringX = -100;
  let ringY = -100;
  let lastX = 0;

  function spawnClickLeaves(x, y) {
    for (let i = 0; i < 4; i++) {
      const leaf = document.createElement('span');
      leaf.className = 'gh-click-leaf';
      leaf.style.left = `${x - 7}px`;
      leaf.style.top = `${y - 7}px`;
      const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
      const dist = 16 + Math.random() * 18;
      leaf.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      leaf.style.setProperty('--ty', `${Math.sin(angle) * dist - 8}px`);
      leaf.style.setProperty('--tr', `${Math.round(Math.random() * 160 - 80)}deg`);
      leaf.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M20 4C11 4 5 10 4 20c9 0 16-6 16-16Z" fill="${i % 2 === 0 ? '#244C35' : '#A5B99B'}"/></svg>`;
      document.body.appendChild(leaf);
      setTimeout(() => leaf.remove(), 660);
    }
  }

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    cursor.classList.add('is-visible');
    ring.classList.add('is-visible');

    const interactive = e.target.closest('a, button, .product-card, .category-card, input, select, textarea');
    cursor.classList.toggle('is-hovering', Boolean(interactive));
    ring.classList.toggle('is-hovering', Boolean(interactive));
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
    ring.classList.remove('is-visible');
  });

  document.addEventListener('mousedown', (e) => {
    cursor.classList.add('is-snipping');
    spawnClickLeaves(e.clientX, e.clientY);
  });

  document.addEventListener('mouseup', () => {
    setTimeout(() => cursor.classList.remove('is-snipping'), 130);
  });

  function tick() {
    currentX += (targetX - currentX) * 0.32;
    currentY += (targetY - currentY) * 0.32;
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;

    const tilt = Math.max(-18, Math.min(18, (currentX - lastX) * 1.4));
    lastX = currentX;

    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${tilt - 14}deg)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
