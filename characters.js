import { initDirectory } from "./directory.js";

// The JSON stores short codes; the page shows the full wording.
const TYPE_LABELS = {
    PC: "Player Character",
    NPC: "Non-Player Character"
};

initDirectory({

    // Where the data lives and which page elements to use
    dataUrl: "characters.json",
    containerId: "character-container",
    searchId: "character-search",
    filterId: "character-filter",

    // How each card looks
    cardClass: "character-card",
    titleField: "name",

    image: {
        field: "portrait",
        className: "character-portrait",
        alt: name => `Portrait of ${name}`
    },

    // [label shown on the card, JSON key or function(record)]
    facts: {
        className: "character-details",
        fields: [
            ["Class", "class"],
            ["Species", "species"],
            ["Age", "age"],
            ["Sex", "sex"],
            ["Home Planet", "homePlanet"],
            ["Alignment", "alignment"],
            ["Type", character => TYPE_LABELS[character.type] ?? character.type]
        ]
    },

    expandable: {
        className: "character-backstory",
        summary: "Read Backstory",
        field: "backstory"
    },

    // The drop-down options (PC / NPC) are written in characters.html
    filter: {
        field: "type",
        populate: false
    },

    // Matches here are listed first; backstories are searched too, but
    // matches found only there are listed after the rest.
    searchFields: ["name", "class", "species", "homePlanet", "alignment"],
    deepSearchFields: ["backstory"],

    messages: {
        empty: "No characters found.",
        error: "Unable to load character records."
    }

});
