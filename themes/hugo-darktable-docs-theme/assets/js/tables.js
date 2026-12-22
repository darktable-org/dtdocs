// Content tables scroll sideways in their container when they are wider than
// the text column (layouts/_markup/render-table.html, css/tables.css).
// Only while a container does scroll is it a named region that takes the
// focus, so it can be scrolled with the keyboard; a table that fits stays out
// of the tab order. Markup: the container [data-table], its name in data-label.

function update(container) {
    if (container.scrollWidth > container.clientWidth) {
        container.tabIndex = 0;
        container.setAttribute('role', 'region');
        container.setAttribute('aria-label', container.dataset.label);
    } else {
        container.removeAttribute('tabindex');
        container.removeAttribute('role');
        container.removeAttribute('aria-label');
    }
}

export function initTables() {
    const containers = document.querySelectorAll('[data-table]');
    if (!containers.length) return;

    // The container changes its width with the window, the table its own
    // when the fonts arrive; both can start or end the scrolling. Observing
    // also reports every size once at the start.
    const observer = new ResizeObserver((entries) => {
        for (const entry of entries) update(entry.target.closest('[data-table]'));
    });
    for (const container of containers) {
        observer.observe(container);
        observer.observe(container.firstElementChild);
    }
}
