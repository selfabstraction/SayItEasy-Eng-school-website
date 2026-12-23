        document.addEventListener('DOMContentLoaded', () => {
            const carousel = document.querySelector('#carouselPeek');
            const track = carousel?.querySelector('.peek-inner');
            if (!carousel || !track) return;

            const slides = Array.from(track.querySelectorAll('.peek-item'));
            if (slides.length < 2) return;

            const prevBtn = carousel.querySelector('[data-slide="prev"]');
            const nextBtn = carousel.querySelector('[data-slide="next"]');
            let currentIndex = 0;
            let isAnimating = false;

            const getStep = () => {
                const item = slides[0];
                const gap = parseFloat(getComputedStyle(track).gap) || 16;
                return item ? item.getBoundingClientRect().width + gap : track.clientWidth;
            };

            const updateUI = () => {
                const trackRect = track.getBoundingClientRect();
                const trackCenter = trackRect.left + trackRect.width / 2;

                let closestIndex = 0;
                let minDistance = Infinity;

                slides.forEach((slide, idx) => {
                    const rect = slide.getBoundingClientRect();
                    const slideCenter = rect.left + rect.width / 2;
                    const distance = Math.abs(trackCenter - slideCenter);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestIndex = idx;
                    }
                });

                currentIndex = closestIndex;

                slides.forEach((slide, idx) => {
                    slide.classList.toggle('is-active', idx === closestIndex);
                });

                if (prevBtn) prevBtn.classList.toggle('is-hidden', closestIndex === 0);
                if (nextBtn) nextBtn.classList.toggle('is-hidden', closestIndex === slides.length - 1);
            };

            const smoothScrollTo = (targetLeft, duration = 350) => {
                if (isAnimating) return;
                isAnimating = true;

                const startLeft = track.scrollLeft;
                const distance = targetLeft - startLeft;
                const startTime = performance.now();

                const easeInOut = (t) =>
                    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

                const step = (now) => {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    track.scrollLeft = startLeft + distance * easeInOut(progress);
                    updateUI();

                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        isAnimating = false;
                        updateUI();
                    }
                };

                requestAnimationFrame(step);
            };

            const goToSlide = (index) => {
                const clampedIndex = Math.max(0, Math.min(index, slides.length - 1));
                smoothScrollTo(clampedIndex * getStep(), 350);
            };

            nextBtn?.addEventListener('click', (e) => {
                e.preventDefault();
                goToSlide(currentIndex + 1);
            });

            prevBtn?.addEventListener('click', (e) => {
                e.preventDefault();
                goToSlide(currentIndex - 1);
            });

            track.addEventListener('scroll', () => {
                if (!isAnimating) updateUI();
            });

            let isDown = false;
            let startX = 0;
            let scrollStart = 0;

            track.addEventListener('mousedown', (e) => {
                isDown = true;
                track.classList.add('is-dragging');
                startX = e.pageX - track.offsetLeft;
                scrollStart = track.scrollLeft;
            });

            window.addEventListener('mouseup', () => {
                if (!isDown) return;
                isDown = false;
                track.classList.remove('is-dragging');

                const step = getStep();
                const nearestIndex = Math.round(track.scrollLeft / step);
                goToSlide(nearestIndex);
            });

            track.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - track.offsetLeft;
                const walk = (x - startX) * 1.2;
                track.scrollLeft = scrollStart - walk;
                updateUI();
            });

            updateUI();
        });  
        
        document.querySelectorAll('.bl-item').forEach((currentItem) => {
            const summary = currentItem.querySelector('summary');
            summary?.addEventListener('click', () => {
                if (!currentItem.open) {
                    document.querySelectorAll('.bl-item[open]').forEach((openItem) => {
                        if (openItem !== currentItem) {
                            openItem.open = false;
                        }
                    });
                }
            });
        });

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