// Theme switcher: the buttons [data-theme-choice] in its list, once in the header and once in
// the chapters drawer. Opening and closing the list is up to js/switchers.js.
import { STORAGE_KEY, applyTheme, onSystemChange, readChoice, saveChoice } from './theme-state.js';

let choice = readChoice();

// Show the theme and mark the choice in both lists.
function show() {
    applyTheme(choice);
    for (const button of document.querySelectorAll('[data-theme-choice]')) {
        button.setAttribute('aria-pressed', String(button.dataset.themeChoice === choice));
    }
}

export function initTheme() {
    show();
    for (const button of document.querySelectorAll('[data-theme-choice]')) {
        button.addEventListener('click', () => {
            choice = button.dataset.themeChoice;
            saveChoice(choice);
            show();
        });
    }
    onSystemChange(show);

    // the choice may have changed without this page noticing
    function showSaved() {
        choice = readChoice();
        show();
    }
    // chosen in another tab (key is null when the whole storage was cleared)
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY || e.key === null) showSaved();
    });
    // chosen on another page, and then back to this one, which the browser kept as it was
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) showSaved();
    });
}
