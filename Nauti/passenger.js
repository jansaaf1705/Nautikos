// MASTER SHIP LIST (ALL CATEGORIES)
// Passenger Ships
const allShips = [
    {name: "Passenger Vessel Ocean Star", type: "Passenger", image: "images/tanker1.png", year: 2010, capacity: "1,200 Passengers"},
    {name: "Passenger Vessel Blue Horizon", type: "Passenger", image: "images/tanker2.png", year: 2012, capacity: "1,500 Passengers"},
    {name: "Passenger Vessel Sea Breeze", type: "Passenger", image: "images/tanker3.png", year: 2014, capacity: "1,800 Passengers"},
    {name: "Passenger Vessel Grand Pearl", type: "Passenger", image: "images/tanker4.png", year: 2016, capacity: "2,000 Passengers"},
    {name: "Passenger Vessel Marine Queen", type: "Passenger", image: "images/tanker5.png", year: 2018, capacity: "2,200 Passengers"},
    {name: "Passenger Vessel Royal Seaways", type: "Passenger", image: "images/tanker2.png", year: 2019, capacity: "2,400 Passengers"},
    {name: "Passenger Vessel Atlantic Dream", type: "Passenger", image: "images/tanker3.png", year: 2020, capacity: "2,600 Passengers"},
    {name: "Passenger Vessel Pacific Crown", type: "Passenger", image: "images/tanker4.png", year: 2022, capacity: "3,000 Passengers"}
];

// Filter only passenger ships
const ships = allShips.filter(ship => ship.type === "Passenger");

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
