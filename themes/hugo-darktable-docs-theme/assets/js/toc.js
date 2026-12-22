// Table of contents in the right-hand column ([data-toc]): its title leads
// back to the top of the page, and the entry of the section in view is marked.

function markCurrentSection(toc) {
    const entries = [];
    for (const link of toc.querySelectorAll('a[href^="#"]:not([data-toc-top])')) {
        const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (heading) entries.push({ link, heading });
    }
    if (!entries.length) return;

    let ticking = false;

    function update() {
        ticking = false;
        // A heading counts as reached once it has scrolled up to where a jump to
        // it puts it: below the sticky header, at scroll-padding-top (base.css),
        // give or take a pixel of rounding.
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 1;
        let current = entries[0];
        for (const entry of entries) {
            if (entry.heading.getBoundingClientRect().top <= offset) current = entry;
        }
        // at the very bottom of the page the last section wins
        const root = document.documentElement;
        if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
            current = entries[entries.length - 1];
        }
        for (const entry of entries) {
            if (entry === current) entry.link.setAttribute('aria-current', 'location');
            else entry.link.removeAttribute('aria-current');
        }
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
}

export function initToc() {
    const toc = document.querySelector('[data-toc]');
    if (!toc) return;

    toc.querySelector('[data-toc-top]')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo(0, 0);
        // the keyboard goes on from the top as well, as after the skip link
        document.getElementById('dt-main')?.focus({ preventScroll: true });
        // drop a "#section" from the address without adding a history entry
        history.replaceState(null, '', window.location.pathname + window.location.search);
    });

    markCurrentSection(toc);
}
