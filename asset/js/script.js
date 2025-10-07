const plantSection = document.querySelector(".plants");
const apiURL = "https://raw.githubusercontent.com/code-cracked/plants-vs-zombies-api/main/data/plants.json";

async function getPlants() {
    const res = await fetch(apiURL);
    const plants = await res.json();
    return Object.values(plants.data)
}

async function renderPlants() {
    const plants = await getPlants();
    let template = "";
    plants.forEach((plant) => {
        template += `
        <div class="plant">
        <h3>${plant.name}</h3>
        <p><<strong Cost:>${plant.cost}</p>
        <p>${plant.recharge}</p>
        <p>${plant.damage}</p>
        <p>${plant.range}</p>
        <p>${plant.recharge}</p>
        <p>${plant.family}</p>
        <p>${plant.description}</p>

        </div>
    `;
    });

    plantSection.innerHTML = template;
}
renderPlants();
