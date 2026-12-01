// ------------------------------------------------------------- Sticky Header Scroll-State:

document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');
    const collapseEl = document.getElementById('navbarNav');

    function updateHeaderState() {
        if (!header) return;
        const scrolled = window.scrollY > 10;
        const menuOpen = collapseEl && collapseEl.classList.contains('show');
        header.classList.toggle('scrolled', Boolean(scrolled || menuOpen));
    }

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    if (collapseEl) {
        collapseEl.addEventListener('shown.bs.collapse', updateHeaderState);
        collapseEl.addEventListener('hidden.bs.collapse', updateHeaderState);

        // Mobile-Menü nach Klick auf Sprungmarke automatisch schließen
        const navLinks = collapseEl.querySelectorAll('a.nav-link, a.btn');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (collapseEl.classList.contains('show') && window.bootstrap && window.bootstrap.Collapse) {
                    const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(collapseEl);
                    bsCollapse.hide();
                }
            });
        });
    }

    // Aktiven Navigations-Link beim Scrollen hervorheben (Startseite)
    const sectionIds = ['leistungen', 'ueber-uns', 'kontakt'];
    const sections = sectionIds
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
        const linkMap = new Map();
        sectionIds.forEach(function (id) {
            const link = document.querySelector('.navbar .nav-link[href="#' + id + '"]');
            if (link) linkMap.set(id, link);
        });

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                linkMap.forEach(function (link, id) {
                    link.classList.toggle('active', id === entry.target.id);
                });
            });
        }, {
            rootMargin: '-25% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }
});
