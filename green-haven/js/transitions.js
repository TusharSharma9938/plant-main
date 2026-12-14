/**
 * GREEN HAVEN — Signature Falling Leaves Page Transition & Ambient Garden System
 */

(function initLeafTransitions() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const LEAF_SHAPES = [
    '<svg viewBox="0 0 64 64" fill="none"><path d="M52 10C30 10 14 23 12 48c18-1 37-13 40-38Z" fill="#A5B99B"/><path d="M12 48C22 36 36 24 52 10" stroke="#244C35" stroke-width="2.5" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 64 64" fill="none"><path d="M32 6C17 16 14 38 32 56 50 38 47 16 32 6Z" fill="#244C35" fill-opacity="0.88"/><path d="M32 12v46" stroke="#E6EDE2" stroke-width="2" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 64 64" fill="none"><path d="M46 10c-13 0-24 6-30 16 6 2 10 5 11 10-5 1-9 4-13 9 11 7 28 3 34-12 3-8 2-17-2-23Z" fill="#6F8F72"/></svg>'
  ];

  // Transition curtain
  const curtain = document.createElement('div');
  curtain.className = 'gh-transition-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);

  function spawnLeafBurst(count) {
    for (let i = 0; i < count; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'gh-falling-leaf';
      const size = 22 + Math.random() * 24;
      leaf.style.width = `${size}px`;
      leaf.style.height = `${size}px`;
      leaf.style.left = `${Math.random() * 96}vw`;
      leaf.style.animationDuration = `${0.85 + Math.random() * 0.65}s`;
      leaf.style.animationDelay = `${Math.random() * 0.25}s`;
      leaf.style.setProperty('--sway-x', `${(Math.random() * 90 - 45).toFixed(0)}px`);
      leaf.style.setProperty('--rot-mid', `${(Math.random() * 220 - 110).toFixed(0)}deg`);
      leaf.style.setProperty('--rot-end', `${(Math.random() * 420 - 210).toFixed(0)}deg`);
      leaf.innerHTML = LEAF_SHAPES[i % LEAF_SHAPES.length];
      document.body.appendChild(leaf);
      setTimeout(() => leaf.remove(), 1700);
    }
  }

  // Arrival leaves if navigated via transition
  if (sessionStorage.getItem('gh_leaf_arrival') === '1') {
    sessionStorage.removeItem('gh_leaf_arrival');
    curtain.classList.add('is-active');
    spawnLeafBurst(10);
    requestAnimationFrame(() => {
      setTimeout(() => curtain.classList.remove('is-active'), 160);
    });
  }

  // Intercept internal page links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const targetUrl = new URL(link.href, window.location.href);
    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;

    e.preventDefault();
    sessionStorage.setItem('gh_leaf_arrival', '1');
    curtain.classList.add('is-active');
    spawnLeafBurst(14);

    setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 620);
  });

  // Subtle ambient drifting leaves
  const ambientLayer = document.createElement('div');
  ambientLayer.className = 'gh-ambient-layer';
  ambientLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ambientLayer);

  function spawnAmbientLeaf() {
    if (document.hidden || ambientLayer.childElementCount >= 3) return;
    const leaf = document.createElement('div');
    leaf.className = 'gh-ambient-leaf';
    const size = 18 + Math.random() * 14;
    const duration = 15 + Math.random() * 9;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size}px`;
    leaf.style.left = `${5 + Math.random() * 90}vw`;
    leaf.style.setProperty('--ambient-dur', `${duration}s`);
    leaf.innerHTML = LEAF_SHAPES[Math.floor(Math.random() * LEAF_SHAPES.length)];
    ambientLayer.appendChild(leaf);
    setTimeout(() => leaf.remove(), duration * 1000 + 200);
  }

  setTimeout(spawnAmbientLeaf, 1800);
  setInterval(spawnAmbientLeaf, 7500);
})();
