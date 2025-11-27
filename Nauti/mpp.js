// MASTER SHIP LIST (ALL CATEGORIES)
// MPP Ships
const allShips = [
    // MPP - Multi Purpose Vessels
    {name: "MPP Vessel Aurora", type: "MPP", image: "images/tanker1.png", year: 2014, capacity: "18,000 DWT"},
    {name: "MPP Vessel Baltic Star", type: "MPP", image: "images/tanker2.png", year: 2016, capacity: "19,500 DWT"},
    {name: "MPP Vessel Orion", type: "MPP", image: "images/tanker3.png", year: 2018, capacity: "20,000 DWT"},
    {name: "MPP Vessel Neptune", type: "MPP", image: "images/tanker4.png", year: 2019, capacity: "21,000 DWT"},
    {name: "MPP Vessel Atlantic", type: "MPP", image: "images/tanker5.png", year: 2020, capacity: "22,000 DWT"},
    {name: "MPP Vessel Polaris", type: "MPP", image: "images/tanker2.png", year: 2021, capacity: "23,000 DWT"},
    {name: "MPP Vessel Horizon", type: "MPP", image: "images/tanker3.png", year: 2022, capacity: "24,000 DWT"},
    {name: "MPP Vessel Summit", type: "MPP", image: "images/tanker4.png", year: 2023, capacity: "25,000 DWT"},
];

// Since this is mpp.html, load all MPP ships
const ships = allShips.filter(ship => ship.type === "MPP");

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
