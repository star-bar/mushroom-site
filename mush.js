const mushrooms = [
    {name: "Chanterelle", scientificName: "Cantharellus Cibarius", image: "chanterelle.webp" },
    {name: "Chicken of the woods", scientificName: "Laetiporus Sulphureus", image:"chicken of the woods.jpg" },
    {name: "Hedgehog", scientificName: "Hydnum Repandum", image: "hedgehog.jpg"},
    {name: "Lion's Mane", scientificName: "Hericium Erinaceus", image: "lions mane.jpg"},
    {name: "Lobster", scientificName: "Hypomyces Lactifluorum", image: "lobster.jpg"},
    {name: "Morel", scientificName: "Morchella Esculenta", image: "morel.jpg"},
    {name: "Oyster", scientificName: "Pleurotus Ostreatus", image: "oyster.avif"},
    {name: "Porcini", scientificName: "Boletus Edulis", image: "porcini.jpg"},
    {name: "Puffball", scientificName: "Calvatia Gigantea", image: "puffball.webp"},
    {name: "Shaggy Mane", scientificName: "Coprinus Comatus", image: "shaggy mane.jpg"}
];

document.addEventListener("DOMContentLoaded", () => {
    const libraryGrid = document.getElementById("mushroom-library-grid");

    if(libraryGrid) {
        mushrooms.forEach(mushroom => {
            libraryGrid.innerHTML += `
            <div class="mushroom-card">
                <img src="${mushroom.image}" alt="${mushroom.name}" class="mushroom-img">
                <div class="mushroom-info">
                 <h3>${mushroom.name}</h3>
                    <p class="scientific-name"><em>${mushroom.scientificName}</em></p>
                    <span class="badge edible">Edible</span>
                </div>
            </div>
         `;

        });
    }
});