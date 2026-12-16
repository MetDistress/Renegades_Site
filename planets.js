async function loadPlanets() {
    const container = document.getElementById("planet-container");

    try {
        const response = await fetch("planets.json");

        if (!response.ok) {
            throw new Error("Unable to load planetary data.");
        }

        const planets = await response.json();

        container.innerHTML = "";

        planets.forEach(planet => {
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

    } catch (error) {
        container.textContent = "Unable to load planetary records.";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", loadPlanets);
