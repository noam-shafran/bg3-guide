const VERSION = '1.0'; /* עדכן בכל שחרור גרסה */

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('versionEl').textContent = 'v' + VERSION;

    // --- Active nav link highlighting on scroll ---
    const sections = document.querySelectorAll('.card[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.getElementById('navbar');

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        let currentId = '';

        sections.forEach(section => {
            if (section.offsetTop <= scrollY) {
                currentId = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
            if (link.classList.contains('active')) {
                link.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
            }
        });
    }

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                updateActiveNav();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });
    updateActiveNav();

    // --- Back to top button ---
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Smooth scroll for nav links ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                const navHeight = navbar.offsetHeight + 60;
                const targetPos = target.offsetTop - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // --- Search functionality ---
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.card');

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();

        if (!query) {
            cards.forEach(card => {
                card.style.display = '';
                clearHighlights(card);
            });
            return;
        }

        cards.forEach(card => {
            clearHighlights(card);
            const text = card.textContent.toLowerCase();
            const match = text.includes(query);
            card.style.display = match ? '' : 'none';
        });
    });

    function clearHighlights(el) {
        el.querySelectorAll('mark.search-hl').forEach(m => {
            m.replaceWith(m.textContent);
        });
    }

    // --- Persist collapsed/expanded state of details ---
    document.querySelectorAll('details').forEach((det, i) => {
        const key = 'bg3guide_details_' + i;
        const saved = localStorage.getItem(key);
        if (saved === 'open') det.open = true;

        det.addEventListener('toggle', () => {
            localStorage.setItem(key, det.open ? 'open' : 'closed');
        });
    });
});
