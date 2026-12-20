(() => {
    const widget = document.getElementById('phone-widget');
    const btn = document.getElementById('phone-btn');
    if (!widget || !btn) return;

    const setOpen = (isOpen) => {
        widget.classList.toggle('active', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!widget.classList.contains('active'));
    });

    document.addEventListener('click', (e) => {
        if (widget.classList.contains('active') && !widget.contains(e.target)) setOpen(false);
    });

    window.addEventListener('scroll', () => {
        if (widget.classList.contains('active')) setOpen(false);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });
})();