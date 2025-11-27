// LIVESTOCK CARRIER SHIPS LIST
const allShips = [
    {name: "Livestock Carrier Al Safa", type: "Livestock", image: "images/tanker1.png", year: 2005, capacity: "7,000 Cattle"},
    {name: "Livestock Carrier Ocean Herd", type: "Livestock", image: "images/tanker2.png", year: 2008, capacity: "9,500 Cattle"},
    {name: "Livestock Carrier Marine Pasture", type: "Livestock", image: "images/tanker3.png", year: 2010, capacity: "8,200 Cattle"},
    {name: "Livestock Carrier Horizon Ranch", type: "Livestock", image: "images/tanker4.png", year: 2012, capacity: "10,000 Cattle"},
    {name: "Livestock Carrier Sea Farmer", type: "Livestock", image: "images/tanker5.png", year: 2014, capacity: "7,800 Cattle"},
    {name: "Livestock Carrier Green Grazer", type: "Livestock", image: "images/tanker2.png", year: 2016, capacity: "11,200 Cattle"},
    {name: "Livestock Carrier Marine Shepherd", type: "Livestock", image: "images/tanker3.png", year: 2017, capacity: "12,500 Cattle"},
    {name: "Livestock Carrier Ocean Rancher", type: "Livestock", image: "images/tanker4.png", year: 2019, capacity: "14,000 Cattle"}
];

const ships = allShips.filter(ship => ship.type === "Livestock");

let currentPage = 1;
const itemsPerPage = 16;

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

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
