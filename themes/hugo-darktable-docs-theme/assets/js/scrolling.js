// Tables and code blocks scroll sideways in their own box when they are wider
// than the text column: a table in its .dt-table container
// (layouts/_markup/render-table.html, css/tables.css), a code block in its pre
// (css/code.css). Only while a box does scroll does it take the focus, so it
// can be scrolled with the keyboard; one that fits stays out of the tab order.
//
// A table container is a plain div: while it takes the focus it is a region,
// named by its data-label. A code block needs no name, the focus lands on the
// code itself. Hugo gives tabindex="0" to fenced code blocks whether they
// scroll or not, and none to indented ones; here both follow the same rule.

const BOXES = '[data-table], .dt-content pre';

function update(box) {
    const scrolls = box.scrollWidth > box.clientWidth;
    if (scrolls) {
        box.tabIndex = 0;
    } else {
        box.removeAttribute('tabindex');
    }
    if (box.matches('[data-table]')) {
        if (scrolls) {
            box.setAttribute('role', 'region');
            box.setAttribute('aria-label', box.dataset.label);
        } else {
            box.removeAttribute('role');
            box.removeAttribute('aria-label');
        }
    }
}

export function initScrolling() {
    const boxes = document.querySelectorAll(BOXES);
    if (!boxes.length) return;

    // A box changes its width with the window; a table also its own when the
    // fonts arrive. Both can start or end the scrolling. Observing also
    // reports every size once at the start.
    const observer = new ResizeObserver((entries) => {
        for (const entry of entries) update(entry.target.closest(BOXES));
    });
    for (const box of boxes) {
        observer.observe(box);
        if (box.matches('[data-table]')) observer.observe(box.firstElementChild);
    }
}
