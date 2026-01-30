// Hero carousel + gallery lightbox
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const indicatorsWrap = carousel.querySelector('.carousel-indicators');

    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'indicator';
      btn.setAttribute('aria-label', `Slide ${i+1}`);
      btn.dataset.index = i;
      indicatorsWrap.appendChild(btn);
    });

    // Ensure carousel images load eagerly and have a fallback if external host blocks hotlinking
    slides.forEach(s => {
      const img = s.querySelector('img');
      if (!img) return;
      try { img.loading = 'eager'; } catch (e) {}
      img.addEventListener('error', () => {
        // fallback to bundled hero image
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1';
          img.src = 'assets/images/hero-siomay.jpg';
          console.warn('Carousel image failed to load, using fallback image');
        }
      });
    });

    const indicators = Array.from(indicatorsWrap.children);
    let current = slides.findIndex(s => s.classList.contains('current'));
    if (current === -1) current = 0;

    function goTo(idx) {
      slides.forEach((s,i)=> s.classList.toggle('current', i===idx));
      indicators.forEach((b,i)=> b.classList.toggle('active', i===idx));
      current = idx;
    }

    goTo(current);

    prevBtn.addEventListener('click', ()=> goTo((current-1+slides.length)%slides.length));
    nextBtn.addEventListener('click', ()=> goTo((current+1)%slides.length));
    indicators.forEach(b => b.addEventListener('click', e => goTo(Number(e.target.dataset.index))));

    let interval = parseInt(carousel.dataset.interval, 10) || 4000;
    let timer = setInterval(()=> goTo((current+1)%slides.length), interval);
    carousel.addEventListener('mouseenter', ()=> clearInterval(timer));
    carousel.addEventListener('mouseleave', ()=> timer = setInterval(()=> goTo((current+1)%slides.length), interval));
  }

  // Lightbox for gallery
  const gallery = document.querySelector('.gallery-grid');
  if (gallery) {
    gallery.addEventListener('click', (e) => {
      const img = e.target.closest('img');
      if (!img) return;
      // try to show larger image if possible by requesting larger size from Unsplash
      let src = img.src;
      if (src.includes('source.unsplash.com')) {
        src = src.replace(/(\d+)x(\d+)/, '1200x900');
      }
      const overlay = document.createElement('div');
      overlay.className = 'lightbox';
      overlay.innerHTML = `<div class="lightbox-inner"><img src="${src}" alt="${img.alt}" /><button class="lightbox-close" aria-label="Tutup">✕</button></div>`;
      document.body.appendChild(overlay);
      overlay.querySelector('.lightbox-close').addEventListener('click', ()=> overlay.remove());
      overlay.addEventListener('click', (ev)=> { if (ev.target === overlay) overlay.remove(); });
    });
  }
});