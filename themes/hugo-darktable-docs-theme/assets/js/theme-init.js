// Sets the theme before the page is drawn, so a dark page does not flash gray first.
// The one script that is written into the <head> (layouts/_partials/theme-init.html).
import { applyTheme, readChoice } from './theme-state.js';

applyTheme(readChoice());
