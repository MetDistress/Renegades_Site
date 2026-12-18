async function loadPlanets() {
    const container = document.getElementById("planet-container");

    try {
        const response = await fetch("planets.json");

        if (!response.ok) {
            throw new Error("Unable to load planetary data.");
        }

        const planets = await response.json();
        const searchInput = document.getElementById("planet-search");
        const planetFilter = document.getElementById("planet-filter");
        const regions = [...new Set(planets.map(planet => planet.region))];

        regions.sort();

        regions.forEach(region => {

            const option = document.createElement("option");

            option.value = region;
            option.textContent = region;

            planetFilter.appendChild(option);

        });
        
        function displayPlanets(planetList) {

    container.innerHTML = "";

    if (planetList.length === 0) {
        container.textContent = "No planets found.";
        return;
    }

    planetList.forEach(planet => {
            const article = document.createElement("article");
            article.classList.add("planet-card");
            //Planet Nmae
            const title = document.createElement("h3");
            title.textContent = planet.name;

            // Planet image
            const image = document.createElement("img");
            
            image.src = planet.image;
            image.alt = `Image of ${planet.name}`;
            
            image.classList.add("planet-image");
            
            image.loading = "lazy";

            image.addEventListener("error", () => {
                image.remove();
            });
        
        
            const details = document.createElement("div");
            details.classList.add("planet-details");

            const fields = [
                ["Region", planet.region],
                ["Sector", planet.sector],
                ["System", planet.system],
                ["Grid Square", planet.gridSquare ?? planet["grid-square"]],
                ["Climate", planet.climate]
            ];

            fields.forEach(([label, value]) => {
                const paragraph = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = `${label}: `;
                paragraph.append(strong, document.createTextNode(value ?? "Unknown"));
                details.appendChild(paragraph);
            });

                // Create expandable planet description
                const planetDescription = document.createElement("details");
                planetDescription.classList.add("planet-description");

                // Create clickable heading
                const summary = document.createElement("summary");
                summary.textContent = "Read Planet Description";

                // Create description paragraph
                const description = document.createElement("p");
                description.textContent = planet.description;

                // Assemble expandable section
                planetDescription.append(summary, description);

               // Assemble planet card
                article.appendChild(title);
                
                // Only display an image if one is provided
                if (planet.image) {
                    article.appendChild(image);
                }
                
                article.append(details, planetDescription);
                
                container.appendChild(article);

        });
        }

displayPlanets(planets);

function updatePlanets() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const selectedRegion = planetFilter.value;

    const filteredPlanets = planets.filter(planet => {

        const matchesSearch =
            planet.name.toLowerCase().includes(searchTerm) ||
            planet.region.toLowerCase().includes(searchTerm) ||
            planet.sector.toLowerCase().includes(searchTerm) ||
            planet.system.toLowerCase().includes(searchTerm) ||
            planet.climate.toLowerCase().includes(searchTerm);

        const matchesRegion =
            selectedRegion === "all" ||
            planet.region === selectedRegion;

        return matchesSearch && matchesRegion;

    });

    displayPlanets(filteredPlanets);

}

searchInput.addEventListener("input", updatePlanets);

planetFilter.addEventListener("change", updatePlanets);

        
    } catch (error) {
        container.textContent = "Unable to load planetary records.";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", loadPlanets);
