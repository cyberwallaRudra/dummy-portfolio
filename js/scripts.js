/*
 * CyberWalla Portfolio
 * Navigation behavior adapted from the supplied Start Bootstrap Freelancer script.
 */

window.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('#mainNav');

    const navbarShrink = () => {
        if (!navbar) return;
        navbar.classList.toggle('navbar-shrink', window.scrollY > 20);
    };

    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    if (navbar) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    }

    const toggler = document.querySelector('.navbar-toggler');
    document.querySelectorAll('#navbarResponsive .nav-link').forEach(item => {
        item.addEventListener('click', () => {
            if (toggler && window.getComputedStyle(toggler).display !== 'none') {
                toggler.click();
            }
        });
    });

    const form = document.querySelector('#contactForm');
    const notice = document.querySelector('#formNotice');

    if (form && notice) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            notice.textContent = 'Thanks! Your message is ready to be connected to a backend/email service.';
            notice.classList.add('show');
            form.reset();
        });
    }
});
