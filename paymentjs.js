        const menuIcon = document.querySelector('.menu-icon');
        const closeMobileNav = document.querySelector('.close-mobile-nav');
        const mobileNav = document.querySelector('.mobile-nav');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        if (menuIcon && mobileNav) {
            const isMobileRange = () => window.innerWidth >= 320 && window.innerWidth <= 768;

            function setMobileMenuState(isOpen) {
                const shouldOpen = Boolean(isOpen) && isMobileRange();
                mobileNav.classList.toggle('is-open', shouldOpen);
                menuIcon.setAttribute('aria-expanded', String(shouldOpen));
                mobileNav.setAttribute('aria-hidden', String(!shouldOpen));
            }

            menuIcon.addEventListener('click', () => {
                if (!isMobileRange()) return;
                const isOpen = !mobileNav.classList.contains('is-open');
                setMobileMenuState(isOpen);
            });

            closeMobileNav?.addEventListener('click', () => {
                setMobileMenuState(false);
            });

            mobileNavLinks.forEach((link) => {
                link.addEventListener('click', () => {
                    setMobileMenuState(false);
                });
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
                    setMobileMenuState(false);
                }
            });

            window.addEventListener('resize', () => {
                if (!isMobileRange() && mobileNav.classList.contains('is-open')) {
                    setMobileMenuState(false);
                }
            });
        }

document.querySelectorAll('[data-url]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = btn.dataset.url;
    if (!url) return;

    window.location.href = url;
  });
});