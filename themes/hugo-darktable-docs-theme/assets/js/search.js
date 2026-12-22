// Search with lunr. The index (index.json, built by layouts/home.json)
// is loaded the first time the field gets the focus.
// Markup (layouts/_partials/header.html): the form [data-search]
// with the index URL in data-index-url, the field [data-search-input], the
// result list [data-search-results], a screen reader status line
// [data-search-status] and the "Ctrl K" hint [data-search-hint].
import lunr from './vendor/lunr.js';
import { isMenuOpen, setMenu, smallScreen } from './menu.js';

// lunr's own trimmer drops every letter outside ASCII at the ends of a word
const trimmer = (token) => token.update((s) => s.replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, ''));
lunr.Pipeline.registerFunction(trimmer, 'unicodeTrimmer');

const RESULT_LIMIT = 20;
const EXCERPT_LENGTH = 160;

let form, input, results, status;
let index = null;      // the lunr index, once loaded
let loading = null;    // the running download of the index
const pages = {};      // page data by URL
let selected = -1;     // result chosen with the arrow keys, -1 for none

// Load the index; on failure the next focus of the field tries again.
async function loadIndex() {
    let data;
    try {
        const response = await fetch(form.dataset.indexUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        data = await response.json();
    } catch (error) {
        console.error('Error loading search index:', error);
        loading = null;
        return;
    }
    for (const page of data) pages[page.href] = page;

    index = lunr(function () {
        this.pipeline.remove(lunr.stemmer);
        this.pipeline.before(lunr.trimmer, trimmer);
        this.pipeline.remove(lunr.trimmer);
        this.searchPipeline.remove(lunr.stemmer);
        // the fields and how much a match in each counts
        this.field('title', { boost: 5 });
        this.field('content', { boost: 2 });
        this.field('tags', { boost: 1 });
        this.ref('href');
        for (const page of data) this.add(page);
    });
    // show the results for a term typed while the index was loading, unless the
    // focus has moved on: the results would cover what it is on now
    if (document.activeElement === input) showResults();
}

function search(text) {
    const terms = lunr.tokenizer(text);
    if (!terms.length) return [];
    const found = index.query((query) => {
        for (const term of terms) {
            // an exact match counts most
            query.term(term, { usePipeline: true, boost: 100 });
            // then words that contain the term
            query.term(term, {
                usePipeline: false,
                boost: 5,
                wildcard: lunr.Query.wildcard.LEADING | lunr.Query.wildcard.TRAILING,
            });
            // then words that differ by one letter
            query.term(term, { usePipeline: false, editDistance: 1, boost: 1 });
        }
    });
    return found.sort((a, b) => b.score - a.score).slice(0, RESULT_LIMIT);
}

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// The part of the text around the first match.
function excerpt(text, pattern) {
    const at = text.search(pattern);
    if (at === -1) return text.substring(0, EXCERPT_LENGTH) + '...';
    const half = EXCERPT_LENGTH / 2;
    const start = Math.max(0, at - half);
    const end = Math.min(text.length, at + half);
    return (start > 0 ? '...' : '') + text.substring(start, end) + (end < text.length ? '...' : '');
}

// Fill an element with the text, every match wrapped in <mark>.
function appendHighlighted(element, text, pattern) {
    let last = 0;
    for (const match of text.matchAll(pattern)) {
        element.append(text.substring(last, match.index));
        const mark = document.createElement('mark');
        mark.textContent = match[0];
        element.append(mark);
        last = match.index + match[0].length;
    }
    element.append(text.substring(last));
}

function resultLink(result, i) {
    const page = pages[result.ref];
    const words = Object.keys(result.matchData.metadata).map(escapeRegExp).join('|');
    const pattern = new RegExp(words, 'ig');

    const link = document.createElement('a');
    link.className = 'dt-search__result';
    link.id = `dt-search-result-${i}`;
    link.href = page.href;
    link.tabIndex = -1;   // chosen with the arrow keys, not with Tab
    link.setAttribute('role', 'option');
    link.setAttribute('aria-selected', 'false');

    const title = document.createElement('b');
    title.className = 'dt-search__result-title';
    appendHighlighted(title, page.title, pattern);

    const content = document.createElement('small');
    content.className = 'dt-search__result-text';
    appendHighlighted(content, excerpt(page.content, pattern), pattern);

    link.append(title, content);
    return link;
}

function closeResults() {
    selected = -1;
    results.replaceChildren();
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    status.textContent = '';
}

// Search for the text in the field; at least two letters are needed.
function showResults() {
    closeResults();
    const text = input.value;
    if (text.length < 2 || !index) return;

    const found = search(text);
    if (!found.length) {
        status.textContent = status.dataset.noResults;
        return;
    }
    results.replaceChildren(...found.map(resultLink));
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    status.textContent = status.dataset.results.replace('%d', found.length);
}

// Mark the result at the given position (wrapping around at both ends).
function select(position) {
    const items = results.querySelectorAll('a');
    if (!items.length) return;
    selected = (position + items.length) % items.length;
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === selected)));
    input.setAttribute('aria-activedescendant', items[selected].id);
    items[selected].scrollIntoView({ block: 'nearest' });
}

function onKeydown(e) {
    // While an input method (Japanese, Chinese …) is composing a word, Enter,
    // the arrows and Esc belong to it. Safari ends the composition before the
    // keydown of its Enter, which then only shows as keyCode 229.
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape') {
        // Esc empties the field; only an empty field lets it through, so that
        // it can close the chapters drawer the field may sit in
        if (!input.value) return;
        e.stopPropagation();
        closeResults();
        input.value = '';
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        select(selected + 1);
    } else if (e.key === 'ArrowUp') {
        // from no selection, up goes to the last result
        e.preventDefault();
        select(Math.max(selected, 0) - 1);
    } else if (e.key === 'Enter') {
        // go to the chosen result, or the first one
        e.preventDefault();
        results.querySelectorAll('a')[Math.max(selected, 0)]?.click();
    }
}

// Ctrl+K / Cmd+K: put the cursor into the search field. On a small screen
// the field is in the chapters drawer, which has to be opened first.
function focusField() {
    if (smallScreen.matches && !isMenuOpen()) setMenu(true);
    input.focus();
    input.select();
}

// The form sits in the header on wide screens and at the top of the chapters
// drawer on small screens. It is moved, so the page never has two search fields.
function placeForm() {
    const slot = document.querySelector('[data-search-slot]');
    const drawer = document.querySelector('[data-menu]');
    if (!slot || !drawer) return;
    if (smallScreen.matches) {
        drawer.prepend(form);
    } else if (form.parentElement !== slot) {
        slot.append(form);
        closeResults();
    }
}

export function initSearch() {
    form = document.querySelector('[data-search]');
    if (!form) return;
    input = form.querySelector('[data-search-input]');
    results = form.querySelector('[data-search-results]');
    status = form.querySelector('[data-search-status]');

    input.addEventListener('focus', () => {
        if (index) showResults();
        else loading ??= loadIndex();
    });
    input.addEventListener('input', showResults);
    input.addEventListener('keydown', onKeydown);
    form.addEventListener('focusout', (e) => {
        if (e.relatedTarget && !form.contains(e.relatedTarget)) closeResults();
    });
    form.addEventListener('submit', (e) => e.preventDefault());

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            focusField();
        }
    });
    // a click anywhere else closes the results
    document.addEventListener('click', (e) => {
        if (!form.contains(e.target)) closeResults();
    });

    // show the modifier key of the platform in the hint
    const platform = navigator.userAgentData?.platform ?? navigator.platform;
    if (/mac|iphone|ipad/i.test(platform)) {
        form.querySelector('[data-search-hint]').textContent = '⌘K';
    }

    placeForm();
    smallScreen.addEventListener('change', placeForm);
}
