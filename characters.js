async function loadCharacters() {

    const container = document.getElementById("character-container");

    try {

        const response = await fetch("characters.json");

        if (!response.ok) {
            throw new Error("Unable to load character data.");
        }

        const characters = await response.json();
        const searchInput = document.getElementById("character-search");
        const characterFilter = document.getElementById("character-filter");
        
    function displayCharacters(characterList) {

        container.innerHTML = "";

        if (characterList.length === 0) {
            container.textContent = "No characters found.";
            return;
        }

        characterList.forEach(character => {

            // Create character card
            const article = document.createElement("article");
            article.classList.add("character-card");

            // Character name
            const title = document.createElement("h4");
            title.textContent = character.name;

            // Character portrait
            const portrait = document.createElement("img");

            portrait.src = character.portrait;
            portrait.alt = `Portrait of ${character.name}`;

            portrait.classList.add("character-portrait");

            portrait.loading = "lazy";

            // Character information
            const details = document.createElement("div");
            details.classList.add("character-details");

            const fields = [
                ["Class", character.class],
                ["Species", character.species],
                ["Age", character.age],
                ["Sex", character.sex],
                ["Home Planet", character.homePlanet],
                ["Alignment", character.alignment],
                ["Type", character.type]
            ];

            fields.forEach(([label, value]) => {

                const paragraph = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = `${label}: `;

                paragraph.append(
                    strong,
                    document.createTextNode(value ?? "Unknown")
                );

                details.appendChild(paragraph);

            });

            // Expandable backstory
            const backstory = document.createElement("details");
            backstory.classList.add("character-backstory");

            const summary = document.createElement("summary");
            summary.textContent = "Read Backstory";

            const description = document.createElement("p");
            description.textContent = character.backstory;

            backstory.append(summary, description);

            // Assemble character card
            article.appendChild(title);

                if (character.portrait) {
                    article.appendChild(portrait);
                }

            article.append(details, backstory);

            container.appendChild(article);

        });
    }

displayCharacters(characters);

function updateCharacters() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const selectedType = characterFilter.value;

    const filteredCharacters = characters.filter(character => {

        const matchesSearch =
            character.name.toLowerCase().includes(searchTerm) ||
            character.species.toLowerCase().includes(searchTerm) ||
            character.class.toLowerCase().includes(searchTerm) ||
            character.homePlanet.toLowerCase().includes(searchTerm);

        const matchesType =
            selectedType === "all" ||
            character.type === selectedType;

        return matchesSearch && matchesType;

    });

    displayCharacters(filteredCharacters);

}

searchInput.addEventListener("input", updateCharacters);

characterFilter.addEventListener("change", updateCharacters);
        
    } catch (error) {

        container.textContent = "Unable to load character records.";
        console.error(error);

    }

}

document.addEventListener("DOMContentLoaded", loadCharacters);
