// The color theme: which one the reader chose and which one is shown.
// The choice is "auto" or the name of a theme (layouts/_partials/switcher-theme.html lists
// them); "auto" follows the system settings (systemTheme()).
// It is kept in localStorage, so it holds for every version and language on the same host.
// The theme shown is <html data-theme>, which the CSS goes by (css/theme-bright.css,
// css/theme-dark.css; no file of its own for "gray": those are the values of tokens.css).

export const STORAGE_KEY = 'dt-theme';

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const systemContrast = window.matchMedia('(prefers-contrast: more)');

// Dark comes first: whoever asks for a dark screen and more contrast does not want a white page.
function systemTheme() {
    if (systemDark.matches) return 'dark';
    return systemContrast.matches ? 'bright' : 'gray';
}

// calls back when one of the system settings changes
export function onSystemChange(callback) {
    for (const query of [systemDark, systemContrast]) query.addEventListener('change', callback);
}

// localStorage throws where the browser blocks it: then the choice lasts for one page
export function readChoice() {
    try {
        return localStorage.getItem(STORAGE_KEY) ?? 'auto';
    } catch {
        return 'auto';
    }
}

export function saveChoice(choice) {
    try {
        if (choice === 'auto') localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, choice);
    } catch {
        // nothing to do, see above
    }
}

export function applyTheme(choice) {
    document.documentElement.dataset.theme = choice === 'auto' ? systemTheme() : choice;
}
