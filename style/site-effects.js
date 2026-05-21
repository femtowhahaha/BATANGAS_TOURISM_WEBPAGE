(function () {
    function ready(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }

    ready(function () {
        document.body.classList.add('site-ready');

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-link[href]').forEach(function (link) {
            const href = link.getAttribute('href');
            if (!href) return;

            const linkPage = href.split('#')[0];
            if (linkPage === currentPage) {
                link.classList.add('active');
            }
        });

        const navbar = document.querySelector('.navbar');
        const updateNavbar = function () {
            if (!navbar) return;
            navbar.classList.toggle('site-scrolled', window.scrollY > 30);
            navbar.classList.toggle('scrolled', window.scrollY > 30);
        };

        updateNavbar();
        window.addEventListener('scroll', updateNavbar, { passive: true });

        const revealSelector = [
            'header',
            'main',
            'main section',
            '.section',
            '.card',
            '.explore-card',
            '.destination-card',
            '.food-card',
            '.district-card',
            '.stat-box',
            '.feature-box',
            '.info-card',
            '.reveal'
        ].join(', ');

        const revealItems = Array.from(document.querySelectorAll(revealSelector))
            .filter(function (item) {
                return !item.closest('nav') && !item.closest('footer');
            });

        revealItems.forEach(function (item, index) {
            item.classList.add('js-reveal');
            item.style.setProperty('--reveal-delay', Math.min(index % 6, 5) * 55 + 'ms');
        });

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

            revealItems.forEach(function (item) {
                observer.observe(item);
            });
        } else {
            revealItems.forEach(function (item) {
                item.classList.add('is-visible');
                item.classList.add('visible');
            });
        }

        document.querySelectorAll('.card, .explore-card, .destination-card, .food-card, .stat-box').forEach(function (item) {
            item.classList.add('site-hover-lift');
        });

        let backToTop = document.getElementById('backToTop') || document.getElementById('btnBackToTop') || document.getElementById('btn-back-to-top');
        if (!backToTop) {
            backToTop = document.createElement('button');
            backToTop.type = 'button';
            backToTop.id = 'siteBackToTop';
            backToTop.setAttribute('aria-label', 'Back to top');
            backToTop.innerHTML = '&uarr;';
            document.body.appendChild(backToTop);
        }

        backToTop.classList.add('site-back-to-top');

        const updateBackToTop = function () {
            backToTop.classList.toggle('is-visible', window.scrollY > 420);
            backToTop.classList.toggle('show', window.scrollY > 420);
        };

        updateBackToTop();
        window.addEventListener('scroll', updateBackToTop, { passive: true });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        document.querySelectorAll('.navbar-collapse .nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                const collapse = link.closest('.navbar-collapse');
                if (!collapse || !collapse.classList.contains('show') || !window.bootstrap) return;

                const instance = window.bootstrap.Collapse.getOrCreateInstance(collapse);
                instance.hide();
            });
        });
    });
})();
