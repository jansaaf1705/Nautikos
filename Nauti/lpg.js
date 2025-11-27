// LPG Tankers (16 Ships)
const ships = [
    {name: "LPG Tanker Atlas", type: "LPG", image: "images/tanker1.png", year: 2010, capacity: "8,000 m³"},
    {name: "LPG Tanker Falcon", type: "LPG", image: "images/tanker2.png", year: 2012, capacity: "9,500 m³"},
    {name: "LPG Tanker Horizon", type: "LPG", image: "images/tanker3.png", year: 2014, capacity: "10,000 m³"},
    {name: "LPG Tanker Oceanic", type: "LPG", image: "images/tanker4.png", year: 2016, capacity: "12,000 m³"},
    {name: "LPG Tanker MarinePro", type: "LPG", image: "images/tanker5.png", year: 2018, capacity: "11,000 m³"},
    {name: "LPG Tanker Atlantic", type: "LPG", image: "images/tanker2.png", year: 2017, capacity: "9,200 m³"},
    {name: "LPG Tanker TitanX", type: "LPG", image: "images/tanker3.png", year: 2019, capacity: "10,500 m³"},
    {name: "LPG Tanker Seaway", type: "LPG", image: "images/tanker4.png", year: 2020, capacity: "12,500 m³"},

    {name: "LPG Tanker Polaris", type: "LPG", image: "images/tanker1.png", year: 2011, capacity: "8,700 m³"},
    {name: "LPG Tanker Nimbus", type: "LPG", image: "images/tanker2.png", year: 2013, capacity: "9,800 m³"},
    {name: "LPG Tanker Vantage", type: "LPG", image: "images/tanker3.png", year: 2015, capacity: "10,200 m³"},
    {name: "LPG Tanker Eclipse", type: "LPG", image: "images/tanker4.png", year: 2017, capacity: "11,300 m³"},
    {name: "LPG Tanker MarineOne", type: "LPG", image: "images/tanker5.png", year: 2018, capacity: "12,200 m³"},
    {name: "LPG Tanker Voyager", type: "LPG", image: "images/tanker3.png", year: 2016, capacity: "9,900 m³"},
    {name: "LPG Tanker Sentinel", type: "LPG", image: "images/tanker2.png", year: 2014, capacity: "10,300 m³"},
    {name: "LPG Tanker Zenith", type: "LPG", image: "images/tanker1.png", year: 2021, capacity: "13,000 m³"}
];

let currentPage = 1;
const itemsPerPage = 16; // 4 × 4 grid

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

// SHOW SHIPS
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

// -----------------------------
// GRID / LIST TOGGLE
// -----------------------------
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
