document.addEventListener('DOMContentLoaded', () => {
  // Promo Slider Controller
  document.querySelectorAll('[data-cs-slider]').forEach((slider) => {
    const track = slider.querySelector('[data-cs-track]');
    const slides = track ? track.children : [];
    if (!track || slides.length <= 1) return;

    let current = 0;
    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
    };

    const section = slider.closest('section');
    section?.querySelector('[data-cs-prev]')?.addEventListener('click', () => goTo(current - 1));
    section?.querySelector('[data-cs-next]')?.addEventListener('click', () => goTo(current + 1));

    setInterval(() => goTo(current + 1), 6500);
  });

  // Dynamic Category Filter Tabs wired to <salla-products-list>
  const tabsWrap = document.querySelector('[data-cs-cat-tabs]');
  const productList = document.getElementById('cs-home-products');
  if (tabsWrap && productList) {
    tabsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat-source]');
      if (!btn) return;
      tabsWrap.querySelectorAll('button').forEach((b) => {
        b.classList.remove('bg-brand-dark', 'text-white');
        b.classList.add('text-brand-charcoal');
      });
      btn.classList.add('bg-brand-dark', 'text-white');
      btn.classList.remove('text-brand-charcoal');

      productList.setAttribute('source', btn.dataset.catSource || 'latest');
      if (btn.dataset.catValue) {
        productList.setAttribute('source-value', btn.dataset.catValue);
      } else {
        productList.removeAttribute('source-value');
      }
      if (typeof productList.reload === 'function') {
        productList.reload();
      }
    });
  }
});
