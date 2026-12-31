// Small screens: the chapters are a drawer that slides in from the left.
// Markup: the button [data-menu-button], the drawer [data-menu], the backdrop
// [data-menu-backdrop] and the parts of the page behind it [data-menu-behind].

// below the "md" breakpoint (768px); keep in sync with the stylesheets
export const smallScreen = window.matchMedia('(max-width: 767.98px)');

let button, drawer;

export function isMenuOpen() {
    return document.body.classList.contains('is-menu-open');
}

export function setMenu(open) {
    if (!button || !drawer) return;
    const wasOpen = isMenuOpen();
    document.body.classList.toggle('is-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    // the page behind the open drawer can't be reached with the keyboard
    for (const part of document.querySelectorAll('[data-menu-behind]')) {
        part.inert = open;
    }
    if (open) {
        // Bring the current page into view and move the focus into the drawer:
        // to the current page or, on the start page, to the first chapter. Not
        // to the search field above them, which would open the on-screen keyboard.
        const current = drawer.querySelector('[aria-current="page"]');
        current?.scrollIntoView({ block: 'center' });
        (current ?? drawer.querySelector('li a'))?.focus({ preventScroll: true });
    } else if (wasOpen && drawer.contains(document.activeElement)) {
        // the closed drawer is hidden, so the focus goes back to its button
        button.focus();
    }
}

export function initMenu() {
    button = document.querySelector('[data-menu-button]');
    drawer = document.querySelector('[data-menu]');
    if (!button || !drawer) return;
    button.addEventListener('click', () => setMenu(!isMenuOpen()));
    document.querySelector('[data-menu-backdrop]')?.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen()) setMenu(false);
    });
    // the drawer only exists on small screens
    smallScreen.addEventListener('change', (e) => {
        if (!e.matches) setMenu(false);
    });
}
