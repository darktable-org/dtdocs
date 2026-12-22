// Chapters ([data-nav]): a section is expanded or collapsed with the button at
// the end of its row ([data-nav-toggle]). The button's aria-expanded holds the
// state; the class "is-open" on the section's <li> shows the list of subpages and
// is removed only once that list has slid shut. Which sections start open is
// decided by layouts/_partials/nav.html.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// --duration in tokens.css, in milliseconds
function duration() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration')) * 1000;
}

// Let the list of subpages grow from or shrink to zero height.
function slide(list, from, to) {
    if (reduceMotion.matches) return Promise.resolve();
    const animation = list.animate(
        { height: [from, to], overflow: ['hidden', 'hidden'] },
        { duration: duration(), easing: 'ease' },
    );
    return animation.finished;
}

function toggleSection(button) {
    const item = button.parentElement;
    const list = item.querySelector(':scope > ul');
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));

    // a slide that is still running is cancelled
    for (const animation of list.getAnimations()) animation.cancel();

    if (open) {
        item.classList.add('is-open');
        slide(list, '0px', `${list.scrollHeight}px`);
    } else {
        // hide the list once it has shrunk (not if the slide was cancelled)
        slide(list, `${list.scrollHeight}px`, '0px').then(() => item.classList.remove('is-open'), () => {});
    }
}

export function initNav() {
    const nav = document.querySelector('[data-nav]');
    if (!nav) return;

    nav.addEventListener('click', (e) => {
        const button = e.target.closest('[data-nav-toggle]');
        if (button) toggleSection(button);
    });

    // Wide screens: scroll the chapters column so the current page is in its
    // middle. (scrollIntoView would scroll the whole page as well.)
    const current = nav.querySelector('[aria-current="page"]');
    if (current) {
        const navTop = nav.getBoundingClientRect().top;
        const { top, height } = current.getBoundingClientRect();
        nav.scrollTop += top - navTop - (nav.clientHeight - height) / 2;
    }
}
