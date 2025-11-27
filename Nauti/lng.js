// LNG Ships Only
const ships = [
    {name: "LNG Carrier Alpha", type: "LNG", image: "images/tanker1.png", year: 2015, capacity: "150,000 m³"},
    {name: "LNG Carrier Nova", type: "LNG", image: "images/tanker2.png", year: 2017, capacity: "160,000 m³"},
    {name: "LNG Carrier Titan", type: "LNG", image: "images/tanker3.png", year: 2020, capacity: "180,000 m³"},
    {name: "LNG Carrier Orion", type: "LNG", image: "images/tanker4.png", year: 2018, capacity: "170,000 m³"},
    {name: "LNG Carrier Vega", type: "LNG", image: "images/tanker5.png", year: 2019, capacity: "175,000 m³"},{name: "LNG Carrier Titan", type: "LNG", image: "images/tanker3.png", year: 2020, capacity: "180,000 m³"},
    {name: "LNG Carrier Orion", type: "LNG", image: "images/tanker4.png", year: 2018, capacity: "170,000 m³"},
    {name: "LNG Carrier Vega", type: "LNG", image: "images/tanker5.png", year: 2019, capacity: "175,000 m³"}
];

let currentPage = 1;
const itemsPerPage = 4;

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

// Display ships
function renderShips() {
    shipsContainer.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const paginated = ships.slice(start, end);

    paginated.forEach(ship => {
        const card = document.createElement("div");
        card.classList.add("ship-card");

        card.innerHTML = `
            <img src="${ship.image}" alt="${ship.name}">
            <div>
                <h3>${ship.name}</h3>
                <p>Type: ${ship.type}</p>
                <p>Year Built: ${ship.year}</p>
                <p>Capacity: ${ship.capacity}</p>
            </div>
        `;
        shipsContainer.appendChild(card);
    });

    currentPageSpan.textContent = currentPage;
}

// Pagination
document.getElementById("prevPage").addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderShips();
    }
});
document.getElementById("nextPage").addEventListener("click", () => {
    if (currentPage < Math.ceil(ships.length / itemsPerPage)) {
        currentPage++;
        renderShips();
    }
});

// Grid/List Toggle
document.getElementById("gridView").addEventListener("click", () => {
    shipsContainer.classList.add("ships-grid");
    shipsContainer.classList.remove("ships-list");
});
document.getElementById("listView").addEventListener("click", () => {
    shipsContainer.classList.add("ships-list");
    shipsContainer.classList.remove("ships-grid");
});

// Initial load
renderShips();
