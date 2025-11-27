// MASTER SHIP LIST (OFFSHORE + LIVESTOCK = MISC)
const ships = [
    // OFFSHORE VESSELS
    {name: "Offshore Support Vessel Neptune", type: "Misc", image: "images/tanker1.png", year: 2012, capacity: "Dynamic Positioning DP2"},
    {name: "Platform Supply Vessel Atlas", type: "Misc", image: "images/tanker2.png", year: 2015, capacity: "Cargo: 3,200 MT"},
    {name: "Anchor Handling Tug Odin", type: "Misc", image: "images/tanker3.png", year: 2014, capacity: "Bollard Pull: 65T"},
    {name: "Offshore Construction Vessel Horizon", type: "Misc", image: "images/tanker4.png", year: 2018, capacity: "Moonpool + 150T Crane"},
    {name: "ROV Support Vessel SeaQuest", type: "Misc", image: "images/tanker5.png", year: 2020, capacity: "ROV Integrated Operations"},

    // LIVESTOCK VESSELS
    {name: "Livestock Carrier Al-Salam", type: "Misc", image: "images/tanker1.png", year: 2010, capacity: "5,000 Cattle"},
    {name: "Livestock Transporter Gulf Breeze", type: "Misc", image: "images/tanker2.png", year: 2013, capacity: "6,500 Animals"},
    {name: "Livestock Vessel Ocean Herd", type: "Misc", image: "images/tanker3.png", year: 2016, capacity: "7,000 Sheep"},
    {name: "Livestock Carrier Harmony", type: "Misc", image: "images/tanker4.png", year: 2019, capacity: "8,200 Sheep / Goats"},
    {name: "Livestock Vessel Golden Mare", type: "Misc", image: "images/tanker5.png", year: 2021, capacity: "9,000 Animals"}
];

let currentPage = 1;
const itemsPerPage = 16;

const shipsContainer = document.getElementById("shipsContainer");
const currentPageSpan = document.getElementById("currentPage");

// DISPLAY FUNCTION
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

// PAGINATION BUTTONS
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
