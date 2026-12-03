(() => {
    const cards = [...document.querySelectorAll('.photo-card')];
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!cards.length || !box) return;
    let i = 0;

    const show = (n) => {
        i = (n + cards.length) % cards.length;
        const c = cards[i];
        img.src = c.dataset.full;
        img.alt = c.dataset.caption || '';
        cap.textContent = c.dataset.caption || '';
    };
    const open = (n) => {
        show(n);
        box.classList.remove('hidden');
        document.body.classList.add('lightbox-open');
    };
    const close = () => {
        box.classList.add('hidden');
        document.body.classList.remove('lightbox-open');
        img.src = '';
    };

    cards.forEach((c, n) => c.addEventListener('click', () => open(n)));
    document.getElementById('lightbox-close').addEventListener('click', close);
    document.getElementById('lightbox-prev').addEventListener('click', () => show(i - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => show(i + 1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => {
        if (box.classList.contains('hidden')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(i - 1);
        if (e.key === 'ArrowRight') show(i + 1);
    });
})();