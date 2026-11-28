class CaffeineSipProductCard extends HTMLElement {
  connectedCallback() {
    this.product = this.product || JSON.parse(this.getAttribute('product') || '{}');
    if (!this.product?.id) return;
    this.render();
  }

  render() {
    const p = this.product;
    const hasSale = p.is_on_sale && p.regular_price > p.price;

    this.innerHTML = `
      <article class="bg-white dark:bg-white/5 rounded-2xl border border-brand-border dark:border-white/10 overflow-hidden flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
        <a href="${p.url}" class="block aspect-[4/3] bg-brand-cream dark:bg-black/20 overflow-hidden">
          <img src="${p.image?.url || ''}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover" />
        </a>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <p class="text-xs text-brand-charcoal/70 dark:text-brand-ivory/60">${p.subtitle || ''}</p>
            <h3 class="text-base font-bold text-brand-dark dark:text-brand-ivory leading-snug">
              <a href="${p.url}" class="hover:text-primary transition-colors">${p.name}</a>
            </h3>
          </div>
          <div class="pt-3 border-t border-brand-border dark:border-white/10 flex items-center justify-between gap-3">
            <div class="tabular-nums">
              ${hasSale ? `<span class="block text-xs text-brand-charcoal/60 line-through">${salla.money(p.regular_price)}</span>` : ''}
              <span class="text-lg font-extrabold text-primary">${salla.money(p.price)}</span>
            </div>
            <salla-add-product-button
              product-id="${p.id}"
              product-status="${p.status}"
              product-type="${p.type}"
            ></salla-add-product-button>
          </div>
        </div>
      </article>
    `;
  }
}

customElements.define('custom-salla-product-card', CaffeineSipProductCard);
