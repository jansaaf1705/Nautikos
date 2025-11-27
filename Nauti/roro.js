// MASTER SHIP LIST (ALL CATEGORIES)
// RoRo Ships
const allShips = [
    // RORO SHIPS
    {name: "RoRo Vessel Atlantic Runner", type: "RoRo", image: "images/tanker1.png", year: 2012, capacity: "3,000 CEU"},
    {name: "RoRo Vessel Ocean Voyager", type: "RoRo", image: "images/tanker2.png", year: 2014, capacity: "3,500 CEU"},
    {name: "RoRo Vessel Global Trader", type: "RoRo", image: "images/tanker3.png", year: 2016, capacity: "4,000 CEU"},
    {name: "RoRo Vessel Pacific Carrier", type: "RoRo", image: "images/tanker4.png", year: 2018, capacity: "4,200 CEU"},
    {name: "RoRo Vessel Northern Express", type: "RoRo", image: "images/tanker5.png", year: 2019, capacity: "4,500 CEU"},
    {name: "RoRo Vessel Horizon Lift", type: "RoRo", image: "images/tanker2.png", year: 2020, capacity: "4,700 CEU"},
    {name: "RoRo Vessel Titan Roll", type: "RoRo", image: "images/tanker3.png", year: 2021, capacity: "5,000 CEU"},
    {name: "RoRo Vessel Starway", type: "RoRo", image: "images/tanker4.png", year: 2022, capacity: "5,200 CEU"},
];

// Since this is roro.html, filter only roro ships
const ships = allShips.filter(ship => ship.type === "RoRo");

let currentPage = 1;
const itemsPerPage = 16;

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

// DISPLAY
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

// GRID / LIST TOGGLE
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
