document.addEventListener('DOMContentLoaded', () => {
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileNavMenu = document.getElementById('mobile-nav-menu');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const phoneWidget = document.getElementById('phone-widget');
    const phoneBtn = document.getElementById('phone-btn');
    const scrollHomeBtn = document.getElementById('scroll-home-btn');

    // Випадаючі меню: «Захисні споруди» та «Всі послуги»
    const dropdowns = Array.from(document.querySelectorAll('.dropdown-wrapper'))
        .map((wrapper) => ({
            wrapper,
            btn: wrapper.querySelector('.nav-btn'),
            menu: wrapper.querySelector('.dropdown-menu')
        }))
        .filter((dd) => dd.btn && dd.menu);

    function setDropdownState(dd, isOpen) {
        dd.menu.classList.toggle('hidden', !isOpen);
        dd.btn.setAttribute('aria-expanded', String(isOpen));
    }

    function closeAllDropdowns(except) {
        dropdowns.forEach((dd) => {
            if (dd !== except) setDropdownState(dd, false);
        });
    }

    function setMobileMenuState(isOpen) {
        if (!mobileNavMenu || !menuToggleBtn) return;
        mobileNavMenu.classList.toggle('open', isOpen);
        menuToggleBtn.classList.toggle('active', isOpen);
        menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
        if (menuBackdrop) {
            menuBackdrop.classList.toggle('open', isOpen);
        }
        document.body.classList.toggle('menu-open', isOpen);

        if (!isOpen) {
            closeAllDropdowns();
        }
    }

    function setPhoneWidgetState(isOpen) {
        if (!phoneWidget || !phoneBtn) return;
        phoneWidget.classList.toggle('active', isOpen);
        phoneBtn.setAttribute('aria-expanded', String(isOpen));
    }

    function updateScrollHomeBtn() {
        if (!scrollHomeBtn) return;
        scrollHomeBtn.classList.toggle('visible', window.scrollY > 180);
    }

    if (scrollHomeBtn) {
        scrollHomeBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        updateScrollHomeBtn();
    }

    if (menuToggleBtn && mobileNavMenu) {
        menuToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !mobileNavMenu.classList.contains('open');
            setMobileMenuState(isOpen);
        });
    }

    if (menuBackdrop) {
        menuBackdrop.addEventListener('click', () => setMobileMenuState(false));
    }

    if (phoneBtn && phoneWidget) {
        phoneBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !phoneWidget.classList.contains('active');
            setPhoneWidgetState(isOpen);
        });
    }

    // Клік по «Захисні споруди» / «Всі послуги»: відкриває своє меню, інше закриває
    dropdowns.forEach((dd) => {
        dd.btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const willOpen = dd.menu.classList.contains('hidden');
            closeAllDropdowns(dd);
            setDropdownState(dd, willOpen);
        });
    });

    // Пункти випадаючих меню: або прокрутка до розділу (data-target), або перехід за посиланням
    document.querySelectorAll('.sub-nav-btn').forEach((button) => {
        button.addEventListener('click', (e) => {
            const targetId = button.getAttribute('data-target');
            if (!targetId) {
                setMobileMenuState(false);
                closeAllDropdowns();
                return;
            }

            e.preventDefault();
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            setMobileMenuState(false);
            closeAllDropdowns();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    document.addEventListener('click', (e) => {
        if (
            mobileNavMenu &&
            mobileNavMenu.classList.contains('open') &&
            !mobileNavMenu.contains(e.target) &&
            (!menuToggleBtn || !menuToggleBtn.contains(e.target))
        ) {
            setMobileMenuState(false);
        } else if (!e.target.closest('.dropdown-wrapper')) {
            closeAllDropdowns();
        }

        if (phoneWidget && phoneWidget.classList.contains('active') && !phoneWidget.contains(e.target)) {
            setPhoneWidgetState(false);
        }
    });

    window.addEventListener('scroll', () => {
        if (phoneWidget && phoneWidget.classList.contains('active')) {
            setPhoneWidgetState(false);
        }
        updateScrollHomeBtn();
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            setMobileMenuState(false);
            closeAllDropdowns();
            setPhoneWidgetState(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileNavMenu && mobileNavMenu.classList.contains('open')) {
            setMobileMenuState(false);
        }
    }, { passive: true });

    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }
});