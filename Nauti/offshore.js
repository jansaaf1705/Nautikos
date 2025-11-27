// OFFSHORE SHIPS LIST
const allShips = [
    {name: "Offshore Supply Vessel Neptune", type: "Offshore", image: "images/tanker1.png", year: 2012, capacity: "4,500 BHP"},
    {name: "Offshore Support Vessel Atlas", type: "Offshore", image: "images/tanker2.png", year: 2014, capacity: "5,200 BHP"},
    {name: "PSV Marine Pioneer", type: "Offshore", image: "images/tanker3.png", year: 2016, capacity: "4,800 BHP"},
    {name: "AHTS Sea Warrior", type: "Offshore", image: "images/tanker4.png", year: 2011, capacity: "6,000 BHP"},
    {name: "Crew Boat Falcon Swift", type: "Offshore", image: "images/tanker5.png", year: 2018, capacity: "40 Pax"},
    {name: "Survey Vessel Hydro Quest", type: "Offshore", image: "images/tanker2.png", year: 2019, capacity: "Research Class"},
    {name: "Diving Support Vessel Deep Explorer", type: "Offshore", image: "images/tanker3.png", year: 2015, capacity: "DSV Class"},
    {name: "Oil Recovery Vessel Clean Ocean", type: "Offshore", image: "images/tanker4.png", year: 2013, capacity: "Environmental Duty"}
];

const ships = allShips.filter(ship => ship.type === "Offshore");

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
