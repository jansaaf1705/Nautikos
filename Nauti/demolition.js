// MASTER SHIP LIST (ALL CATEGORIES)
// Demolition Ships (Ready for Scrap)
const allShips = [
    {name: "Demo Vessel Iron Breaker", type: "Demolition", image: "images/tanker1.png", year: 1985, capacity: "12,000 LDT"},
    {name: "Demo Vessel Steel Titan", type: "Demolition", image: "images/tanker2.png", year: 1988, capacity: "14,500 LDT"},
    {name: "Demo Vessel Ocean Recycler", type: "Demolition", image: "images/tanker3.png", year: 1990, capacity: "15,000 LDT"},
    {name: "Demo Vessel Marine Crusher", type: "Demolition", image: "images/tanker4.png", year: 1992, capacity: "16,000 LDT"},
    {name: "Demo Vessel Sea Scrapper", type: "Demolition", image: "images/tanker5.png", year: 1995, capacity: "17,800 LDT"},
    {name: "Demo Vessel Horizon Cutter", type: "Demolition", image: "images/tanker2.png", year: 1996, capacity: "18,200 LDT"},
    {name: "Demo Vessel Iron Phoenix", type: "Demolition", image: "images/tanker3.png", year: 1998, capacity: "19,000 LDT"},
    {name: "Demo Vessel Steel Monarch", type: "Demolition", image: "images/tanker4.png", year: 2000, capacity: "20,000 LDT"}
];

// Filter only demolition ships
const ships = allShips.filter(ship => ship.type === "Demolition");

let currentPage = 1;
const itemsPerPage = 16;

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

// DISPLAY CARDS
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
                <p>Lightweight: ${ship.capacity}</p>
            </div>
        `;

        shipsContainer.appendChild(card);
    });

    currentPageSpan.textContent = currentPage;
}

// PAGINATION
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

// GRID / LIST VIEW
document.getElementById("gridView").addEventListener("click", () => {
    shipsContainer.classList.add("ships-grid");
    shipsContainer.classList.remove("ships-list");
});

document.getElementById("listView").addEventListener("click", () => {
    shipsContainer.classList.add("ships-list");
    shipsContainer.classList.remove("ships-grid");
});

// INITIAL LOAD
renderShips();
