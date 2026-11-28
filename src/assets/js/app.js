class CaffeineSipApp {
  init() {
    this.initVideoModal();
    salla.onReady(() => {
      salla.cart.event.onItemAdded(() => {
        salla.logger.log('Item added to Caffeine Sip cart');
      });
    });
  }

  initVideoModal() {
    const modal = document.getElementById('cs-video-modal');
    const player = document.getElementById('cs-video-player');
    const titleEl = document.getElementById('cs-video-title');
    if (!modal || !player) return;

    const closeModal = () => {
      player.pause();
      player.removeAttribute('src');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-video]');
      if (trigger) {
        const src = trigger.getAttribute('data-open-video');
        const title = trigger.getAttribute('data-video-title') || '';
        if (titleEl) titleEl.textContent = title;
        player.src = src;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        player.play().catch(() => {});
      }
      if (event.target.closest('[data-close-video]') || event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CaffeineSipApp().init();
});
