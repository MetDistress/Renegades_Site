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

            const title = document.createElement("h3");
            title.textContent = planet.name;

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

            const description = document.createElement("p");
            description.textContent = planet.description;

            article.append(title, details, description);
            container.appendChild(article);
        });
        }

displayPlanets(planets);

searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredPlanets = planets.filter(planet => {

        return (
            planet.name.toLowerCase().includes(searchTerm) ||
            planet.region.toLowerCase().includes(searchTerm) ||
            planet.sector.toLowerCase().includes(searchTerm) ||
            planet.system.toLowerCase().includes(searchTerm) ||
            planet.climate.toLowerCase().includes(searchTerm)
        );

    });

    displayPlanets(filteredPlanets);

});

        
    } catch (error) {
        container.textContent = "Unable to load planetary records.";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", loadPlanets);
