// Entry point, bundled by Hugo (js.Build) into one file; see layouts/_partials/javascript.html.
// The script is loaded with "defer", so the page is parsed when this runs.
import { initMenu } from './menu.js';
import { initNav } from './nav.js';
import { initScrolling } from './scrolling.js';
import { initSearch } from './search.js';
import { initSwitchers } from './switchers.js';
import { initTheme } from './theme.js';
import { initToc } from './toc.js';

initMenu();
initNav();
initScrolling();
initSearch();
initSwitchers();
initTheme();
initToc();
