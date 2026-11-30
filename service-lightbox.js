document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('.photo-card'));
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!cards.length || !lightbox || !lbImg) return;

    let currentIndex = 0;

    function showSlide(index) {
        currentIndex = (index + cards.length) % cards.length;
        const card = cards[currentIndex];
        const src = card.getAttribute('data-full') || card.querySelector('img')?.src || '';
        const caption = card.getAttribute('data-caption') || '';
        lbImg.src = src;
        lbImg.alt = caption;
        if (lbCaption) lbCaption.textContent = caption;
    }

    function openLightbox(index) {
        showSlide(index);
        lightbox.classList.remove('hidden');
        document.body.classList.add('lightbox-open');
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        document.body.classList.remove('lightbox-open');
        lbImg.src = '';
    }

    cards.forEach((card, index) => {
        card.addEventListener('click', () => openLightbox(index));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showSlide(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showSlide(currentIndex + 1); });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
        else if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
    });
});