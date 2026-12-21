/*
    directory.js

    Shared engine for the Planets and Characters pages. Each page supplies a
    small configuration object (see planets.js and characters.js) and this
    file does the rest: it loads the JSON, builds the cards, and wires up the
    search box and filter drop-down.

    Everything is written with textContent / createElement (never innerHTML),
    so nothing in the JSON can inject markup into the page.
*/

const UNKNOWN = "Unknown";


/* ---------- Small helpers ---------- */

// Create an element with an optional class and text content.
function el(tag, className, text) {

    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;

}

// Show "Unknown" for missing or blank values.
function display(value) {

    if (value === null || value === undefined) return UNKNOWN;

    const text = String(value).trim();

    return text === "" ? UNKNOWN : text;

}

// A field is either a key ("region") or a function (record => value).
function getValue(record, source) {

    return typeof source === "function" ? source(record) : record[source];

}


/* ---------- Cards ---------- */

function createImage(record, imageConfig, title) {

    const src = record[imageConfig.field];

    if (!src) return null;

    const image = el("img", imageConfig.className);

    image.src = src;
    image.alt = imageConfig.alt(title);
    image.loading = "lazy";
    image.decoding = "async";

    // A missing file shouldn't leave a broken-image icon in the card.
    image.addEventListener("error", () => image.remove());

    return image;

}

function createFacts(record, factsConfig) {

    const list = el("div", factsConfig.className);

    for (const [label, source] of factsConfig.fields) {

        const paragraph = el("p");

        paragraph.append(
            el("strong", null, `${label}: `),
            document.createTextNode(display(getValue(record, source)))
        );

        list.appendChild(paragraph);

    }

    return list;

}

function createExpandable(record, expandableConfig) {

    const text = record[expandableConfig.field];

    // Nothing to expand, so don't render an empty "Read ..." box.
    if (!text) return null;

    const details = el("details", expandableConfig.className);

    details.append(
        el("summary", null, expandableConfig.summary),
        el("p", null, text)
    );

    return details;

}

function createCard(record, config) {

    const article = el("article", config.cardClass);
    const title = display(record[config.titleField]);

    // Card titles are h4 because the page's "Known ..." heading is the h3.
    article.appendChild(el("h4", null, title));

    const image = createImage(record, config.image, title);
    if (image) article.appendChild(image);

    article.appendChild(createFacts(record, config.facts));

    const expandable = createExpandable(record, config.expandable);
    if (expandable) article.appendChild(expandable);

    return article;

}


/* ---------- Searching ---------- */

// Join the chosen fields into one lowercase string. Missing fields are fine.
function toSearchText(record, fields) {

    return fields
        .map(field => String(record[field] ?? ""))
        .join(" ")
        .toLowerCase();

}

// Build the lowercase search text for every record once, up front.
function buildIndex(records, config) {

    return records.map(record => ({
        record,
        meta: toSearchText(record, config.searchFields),
        deep: toSearchText(record, config.deepSearchFields ?? [])
    }));

}

/*
    Returns 0 if every search word is found in the short "meta" fields
    (name, species, region...), 1 if the words are only found once the long
    text (backstory / description) is included, or -1 for no match.
    Matches on the meta fields are listed first.
*/
function matchTier(entry, words) {

    if (words.every(word => entry.meta.includes(word))) return 0;

    const everything = `${entry.meta} ${entry.deep}`;

    if (words.every(word => everything.includes(word))) return 1;

    return -1;

}


/* ---------- Filter drop-down ---------- */

function populateFilter(select, records, field) {

    const values = [...new Set(records.map(record => record[field]))]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b));

    for (const value of values) {

        select.appendChild(new Option(value, value));

    }

}


/* ---------- Page setup ---------- */

export async function initDirectory(config) {

    const container = document.getElementById(config.containerId);
    const searchInput = document.getElementById(config.searchId);
    const filterSelect = document.getElementById(config.filterId);

    if (!container) return;

    try {

        const response = await fetch(config.dataUrl);

        if (!response.ok) {
            throw new Error(
                `Could not load ${config.dataUrl} (HTTP ${response.status})`
            );
        }

        const records = await response.json();
        const index = buildIndex(records, config);

        if (filterSelect && config.filter?.populate) {
            populateFilter(filterSelect, records, config.filter.field);
        }

        function render(list) {

            if (list.length === 0) {
                container.replaceChildren(el("p", null, config.messages.empty));
                return;
            }

            const fragment = document.createDocumentFragment();

            for (const record of list) {
                fragment.appendChild(createCard(record, config));
            }

            container.replaceChildren(fragment);

        }

        function update() {

            const words = (searchInput?.value ?? "")
                .toLowerCase()
                .split(/\s+/)
                .filter(Boolean);

            const selected = filterSelect?.value ?? "all";
            const filterField = config.filter?.field;

            const matches = [];

            for (const entry of index) {

                if (
                    selected !== "all" &&
                    filterField &&
                    entry.record[filterField] !== selected
                ) {
                    continue;
                }

                const tier = words.length ? matchTier(entry, words) : 0;

                if (tier === -1) continue;

                matches.push({ record: entry.record, tier });

            }

            // Array.sort is stable, so each group keeps its original order.
            if (words.length) {
                matches.sort((a, b) => a.tier - b.tier);
            }

            render(matches.map(match => match.record));

        }

        update();

        searchInput?.addEventListener("input", update);
        filterSelect?.addEventListener("change", update);

    } catch (error) {

        container.replaceChildren(el("p", null, config.messages.error));
        console.error(error);

        if (location.protocol === "file:") {
            console.warn(
                "Browsers block fetch() for pages opened straight from disk. " +
                "Run a local server (for example: python -m http.server) " +
                "and open http://localhost:8000 instead."
            );
        }

    }

}
