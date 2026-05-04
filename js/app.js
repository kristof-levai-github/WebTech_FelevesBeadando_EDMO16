import { CarAPI } from './api.js'; //CarAPI meghívása az api.js-ből

// DOM elemek kiválasztűsa. hogy a JS lássa a HTML-ben lévő elemeket
const carListContainer = document.getElementById('car-list');
const searchInput = document.getElementById('search-input');
const typeFilter = document.getElementById('type-filter');
const carCountSpan = document.getElementById('car-count');

/* A renderCarList függvény betölti az adatokat a szerverről és megjeleníti a listában */
async function renderCarList() {
    try {
        // 1. Adatok lekérése a szerverről
        let cars = await CarAPI.getAllCars();

        // 2. Szűrési feltételek kiolvasása
        const searchTerm = searchInput.value.toLowerCase();
        const filterType = typeFilter.value;

        // 3. Kliens oldali szűrés (oldal tetején lévő szűrő)
        const filteredCars = cars.filter(car => {
            const matchesSearch = car.brand.toLowerCase().includes(searchTerm) || 
                                  car.model.toLowerCase().includes(searchTerm);
            
            let matchesType = true;
            if (filterType === 'electric') matchesType = car.electric;
            if (filterType === 'combustion') matchesType = !car.electric;

            return matchesSearch && matchesType;
        });

        // 4. UI frissítése (Autó darabszám)
        carCountSpan.textContent = `${filteredCars.length} találat`;

        // 5. Konténer ürítése, hogy a lista törölve legyen
        carListContainer.innerHTML = '';

        if (filteredCars.length === 0) {
            carListContainer.innerHTML = '<p class="info-msg">Nincs a feltételeknek megfelelő autó.</p>';
            return;
        }

        // 6. Kártyák legenerálása
        filteredCars.forEach(car => {
            const carCard = document.createElement('div');
            carCard.className = 'car-card';
            
            carCard.innerHTML = `
                <div class="tag ${car.electric ? 'tag-electric' : 'tag-normal'}">
                    ${car.electric ? 'Elektromos' : 'Hagyományos'}
                </div>
                <h3>${car.brand} ${car.model}</h3>
                <div class="data-row"><strong>Tulaj:</strong> <span>${car.owner}</span></div>
                <div class="data-row"><strong>Fogyasztás:</strong> <span>${car.fuelUse} L/100km</span></div>
                <div class="data-row"><strong>Dátum:</strong> <span>${car.dayOfCommission}</span></div>
                
                <button class="details-btn" style="width: 100%; margin-top: 10px;">
                    Részletek és kezelés
                </button>
            `;

            // Transzparens navigáció ID alapján
            carCard.querySelector('.details-btn').onclick = () => {
                window.location.href = `details.html?id=${car.id}`;
            };

            carListContainer.appendChild(carCard);
        });
    // Hibakezelés
    } catch (err) {
        carListContainer.innerHTML = `<div class="error">Szerverhiba történt: ${err.message}</div>`;
        console.error("Renderelési hiba:", err);
    }
}

// Eseményfigyelők regisztrálása - Ha input van, vagy változik
if (searchInput) searchInput.addEventListener('input', renderCarList);
if (typeFilter) typeFilter.addEventListener('change', renderCarList);

// Első betöltéskor futtatás, hogy betöltse az adatokat
document.addEventListener('DOMContentLoaded', renderCarList);

// Validációs segédfüggvény (az űrlapok használják a create.html és edit.html oldalakon)
export function validateCar(carData) {
    const errors = [];
    if (!carData.owner.includes(' ')) errors.push("A tulajdonos nevében legalább egy szóköznek lennie kell!");
    if (carData.electric && carData.fuelUse !== 0) errors.push("Elektromos autó fogyasztása 0 kell legyen!");
    if (!carData.electric && carData.fuelUse <= 0) errors.push("Hagyományos autó fogyasztása > 0 kell legyen!");
    return errors;
}