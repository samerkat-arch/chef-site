/**
 * Скрипт для сайта шеф-повара Петрова
 * Только рабочие функции: плавный скролл + активная ссылка
 */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // ПЛАВНЫЙ СКРОЛЛ ПО ЯКОРЯМ
    // ============================================
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || !href.startsWith('#')) return;

            e.preventDefault();
            const target = document.getElementById(href.substring(1));
            if (!target) return;

            const header = document.querySelector('.header');
            const offset = header ? header.offsetHeight + 20 : 20;

            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: 'smooth'
            });
        });
    });

    // ============================================
    // АКТИВНАЯ ССЫЛКА ПРИ СКРОЛЛЕ
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                navLinks.forEach(function (link) {
                    const isActive = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('active', isActive);
                });
            });
        }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }
});
/* Активная ссылка навигации */
.nav__link.active {
    color: var(--accent-color);
    text-decoration: underline;
}