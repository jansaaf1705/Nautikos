// MASTER SHIP LIST (ALL CATEGORIES)
// Container Ships
const allShips = [
    // GEARED
    {name: "Container Ship Geared Alpha", type: "Geared", image: "images/tanker1.png", year: 2015, capacity: "20,000 TEU"},
    {name: "Container Ship Geared Beta", type: "Geared", image: "images/tanker2.png", year: 2017, capacity: "22,000 TEU"},
    {name: "Container Ship Geared Gamma", type: "Geared", image: "images/tanker3.png", year: 2018, capacity: "21,500 TEU"},
    {name: "Container Ship Geared Delta", type: "Geared", image: "images/tanker4.png", year: 2020, capacity: "23,000 TEU"},

    // GEARLESS
    {name: "Container Ship Gearless Omega", type: "Gearless", image: "images/tanker5.png", year: 2016, capacity: "24,000 TEU"},
    {name: "Container Ship Gearless Sigma", type: "Gearless", image: "images/tanker2.png", year: 2019, capacity: "25,000 TEU"},
    {name: "Container Ship Gearless Theta", type: "Gearless", image: "images/tanker3.png", year: 2021, capacity: "26,000 TEU"},
    {name: "Container Ship Gearless Lambda", type: "Gearless", image: "images/tanker4.png", year: 2022, capacity: "27,000 TEU"}
];

// Since this is container.html, we can filter based on type from URL
const params = new URLSearchParams(window.location.search);
const category = params.get("type") || "All"; // ?type=Geared or ?type=Gearless

const ships = category === "All" 
    ? allShips 
    : allShips.filter(ship => ship.type === category);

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
