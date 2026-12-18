// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  window.scrollTo(0, 0);

  const loadStart = Date.now();

  function dismissLoader() {
    const ls = document.getElementById('loading-screen');
    if (!ls) return;
    const elapsed = Date.now() - loadStart;
    setTimeout(() => {
      ls.classList.add('fade-out');
      setTimeout(() => {
        ls.remove();
        // Correct footer state now that the full document height is known
        const footer = document.getElementById('footer');
        if (footer) {
          const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
          footer.classList.toggle('show', atBottom);
        }
        initializeHeroSection(); // start typewriter only after loader is fully gone
      }, 500);
    }, Math.max(0, 2200 - elapsed)); // 2 × 1.1 s bar iterations
  }

  loadComponents()
    .then(() => {
      setupInteractions();
      initGalleryModal();
      initializeHeader();
      initializeMobileNavigation();
      initializeScrollEffects();
      loadContentComponents();
      setTimeout(initProgressBarResizeObserver, 100);
      dismissLoader();
    })
    .catch(err => {
      console.error('Error loading components:', err);
      dismissLoader();
    });
});

// Back to top button
(function () {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// Footer show/hide — skipped while loading screen is present
// (document height is unreliable until all sections have injected their HTML)
// Batched into one rAF per frame — scrollHeight forces a layout read, which
// is expensive to repeat for every raw scroll event.
(function () {
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (document.getElementById('loading-screen')) return;
      const footer = document.getElementById('footer');
      if (footer) {
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
        footer.classList.toggle('show', atBottom);
      }
    });
  }, { passive: true });
})();

function initializeHeader() {
  // Nav active state + smooth scroll handled by ScrollEffects + SmoothScroll in initializeScrollEffects()
}