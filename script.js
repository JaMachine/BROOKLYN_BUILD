document.addEventListener('DOMContentLoaded', () => {
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileNavMenu = document.getElementById('mobile-nav-menu');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const phoneWidget = document.getElementById('phone-widget');
    const phoneBtn = document.getElementById('phone-btn');
    const scrollHomeBtn = document.getElementById('scroll-home-btn');

    const servicesBtn = document.getElementById('services-btn');
    const servicesDropdown = document.getElementById('services-dropdown');
    const galleryBtn = document.getElementById('to-gallery-btn');
    const mobileLogo = document.querySelector('.menu-mobile-logo');

    function setDropdownState(isOpen) {
        if (!servicesDropdown || !servicesBtn) return;
        servicesDropdown.classList.toggle('hidden', !isOpen);
        servicesBtn.setAttribute('aria-expanded', String(isOpen));
        if (mobileLogo) {
            mobileLogo.classList.toggle('fade-out', isOpen);
        }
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
            setDropdownState(false);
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

    if (servicesBtn && servicesDropdown) {
        servicesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const willOpen = servicesDropdown.classList.contains('hidden');
            setDropdownState(willOpen);
        });
    }

    document.querySelectorAll('.sub-nav-btn').forEach((button) => {
        button.addEventListener('click', (e) => {
            const targetId = button.getAttribute('data-target');
            if (!targetId) {
                setMobileMenuState(false);
                setDropdownState(false);
                return;
            }

            e.preventDefault();
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            setMobileMenuState(false);
            setDropdownState(false);
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    if (galleryBtn) {
        galleryBtn.addEventListener('click', (e) => {
            e.preventDefault();
            setMobileMenuState(false);
            window.location.href = 'tetris.html';
        });
    }

    document.addEventListener('click', (e) => {
        if (
            mobileNavMenu &&
            mobileNavMenu.classList.contains('open') &&
            !mobileNavMenu.contains(e.target) &&
            (!menuToggleBtn || !menuToggleBtn.contains(e.target))
        ) {
            setMobileMenuState(false);
        } else if (
            servicesDropdown &&
            !servicesDropdown.classList.contains('hidden') &&
            (!mobileNavMenu || !mobileNavMenu.contains(e.target))
        ) {
            setDropdownState(false);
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
            setDropdownState(false);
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