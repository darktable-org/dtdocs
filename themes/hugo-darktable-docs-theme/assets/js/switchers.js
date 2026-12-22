// Version and language switchers ([data-switcher]): a button that shows or
// hides a list of links (the "disclosure" pattern). The list is the element
// named by the button's aria-controls; it is hidden with the hidden attribute.
// Esc and a click elsewhere close it.

function setOpen(button, open) {
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}

function openButtons() {
    return document.querySelectorAll('[data-switcher] > button[aria-expanded="true"]');
}

export function initSwitchers() {
    const buttons = document.querySelectorAll('[data-switcher] > button[aria-controls]');
    if (!buttons.length) return;

    for (const button of buttons) {
        button.addEventListener('click', () => {
            const open = button.getAttribute('aria-expanded') !== 'true';
            // only one switcher is open at a time
            for (const other of openButtons()) setOpen(other, false);
            setOpen(button, open);
        });
    }

    document.addEventListener('click', (e) => {
        for (const button of openButtons()) {
            if (!button.parentElement.contains(e.target)) setOpen(button, false);
        }
    });

    // Esc closes the switcher the focus is in, and nothing else (not the
    // chapters drawer that may hold it)
    for (const switcher of document.querySelectorAll('[data-switcher]')) {
        switcher.addEventListener('focusout', (e) => {
            const button = switcher.querySelector(':scope > button[aria-expanded="true"]');
            if (button && e.relatedTarget && !switcher.contains(e.relatedTarget)) setOpen(button, false);
        });
        switcher.addEventListener('keydown', (e) => {
            const button = switcher.querySelector(':scope > button[aria-expanded="true"]');
            if (e.key !== 'Escape' || !button) return;
            e.stopPropagation();
            setOpen(button, false);
            button.focus();
        });
    }
}
