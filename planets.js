import { initDirectory } from "./directory.js";

initDirectory({

    // Where the data lives and which page elements to use
    dataUrl: "planets.json",
    containerId: "planet-container",
    searchId: "planet-search",
    filterId: "planet-filter",

    // How each card looks
    cardClass: "planet-card",
    titleField: "name",

    image: {
        field: "image",
        className: "planet-image",
        alt: name => `Image of ${name}`
    },

    // [label shown on the card, JSON key or function(record)]
    facts: {
        className: "planet-details",
        fields: [
            ["Region", "region"],
            ["Sector", "sector"],
            ["System", "system"],
            ["Grid Square", "gridSquare"],
            ["Climate", "climate"]
        ]
    },

    expandable: {
        className: "planet-description",
        summary: "Read Planet Description",
        field: "description"
    },

    // The drop-down is filled in automatically from the "region" values
    filter: {
        field: "region",
        populate: true
    },

    // Matches here are listed first; descriptions are searched too, but
    // matches found only there are listed after the rest.
    searchFields: ["name", "region", "sector", "system", "gridSquare", "climate"],
    deepSearchFields: ["description"],

    messages: {
        empty: "No planets found.",
        error: "Unable to load planetary records."
    }

});
