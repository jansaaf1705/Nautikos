// MASTER SHIP LIST (ALL CATEGORIES)
const allShips = [
    // BULK CARRIERS
    {name: "Bulk Carrier Horizon", type: "Bulk", image: "images/tanker1.png", year: 2010, capacity: "50,000 DWT"},
    {name: "Bulk Carrier Oceanic", type: "Bulk", image: "images/tanker2.png", year: 2012, capacity: "55,000 DWT"},
    {name: "Bulk Carrier Titan", type: "Bulk", image: "images/tanker3.png", year: 2015, capacity: "60,000 DWT"},
    {name: "Bulk Carrier MarinePro", type: "Bulk", image: "images/tanker4.png", year: 2017, capacity: "58,000 DWT"},
    {name: "Bulk Carrier Atlas", type: "Bulk", image: "images/tanker5.png", year: 2018, capacity: "62,000 DWT"},
    {name: "Bulk Carrier Falcon", type: "Bulk", image: "images/tanker2.png", year: 2016, capacity: "57,500 DWT"},
    {name: "Bulk Carrier Seaway", type: "Bulk", image: "images/tanker3.png", year: 2019, capacity: "61,000 DWT"},
    {name: "Bulk Carrier Zenith", type: "Bulk", image: "images/tanker4.png", year: 2021, capacity: "63,000 DWT"}
];

// Since this is bulk-carriers.html, we can filter only Bulk directly
const ships = allShips.filter(ship => ship.type === "Bulk");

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
