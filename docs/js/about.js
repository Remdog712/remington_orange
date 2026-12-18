document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.scholarship-card, .award-card, .mention-card').forEach((card) => {
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');

        const toggleCard = () => {
            const isOpen = card.classList.toggle('is-open');
            card.setAttribute('aria-expanded', String(isOpen));
        };

        card.addEventListener('click', (event) => {
            if (event.target.closest('summary, details, iframe, button')) return;
            const link = event.target.closest('a');
            if (link) {
                if (!card.classList.contains('is-open')) {
                    event.preventDefault();
                    toggleCard();
                }
                return;
            }
            toggleCard();
        });

        card.addEventListener('keydown', (event) => {
            if (event.target.closest('a, summary, details, iframe, button')) return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleCard();
            }
        });
    });

    // Header Hide/Reveal on Scroll
    let lastScrollTop = 0;
    const header = document.getElementById('main-header');

    if (!header) {
        return;
    }

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            // Scroll Down - hide header
            header.classList.add('header-hidden');
        } else {
            // Scroll Up - show header
            header.classList.remove('header-hidden');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
    });
});
