// A Neptun kód és a base URL beállítása
const NEPTUN = 'EDMO16'; 
const BASE_URL = `https://iit-playground.arondev.hu/api/${NEPTUN}/car`;

/*
Azért van mindenhol async, mert az API hívások nem azonnali válaszokat adnak, hanem várakoznak a szerver válaszára.
    -> Így then, catch helyett használható await és try/catch blokk.
*/

// Az api.js modul kezeli a szerverrel való kommunikációt

export const CarAPI = {
    // GET: Összes autó listázása
    async getAllCars() {
        try {
            // A fetch API segítségével lekérődnek az adatok a szerverről
            const response = await fetch(BASE_URL);
            if (!response.ok) throw new Error(`Szerverhiba: ${response.status}`);
            // A json formátumban visszatérnek az adatok
            return await response.json();
        } catch (error) {
            console.error('Hiba a listázáskor:', error);
            throw error;
        }
    },

    // GET: Adott autó lekérése ID alapján
    async getCarById(id) {
        try {
            // A fetch API segítségével lekérődnek az adatok a szerverről
            const response = await fetch(`${BASE_URL}/${id}`);
            if (!response.ok) throw new Error('Az autó nem található az adatbázisban.');
            // A json formátumban visszatérnek az adatok
            return await response.json();
        } catch (error) {
            console.error('Hiba a lekéréskor:', error);
            throw error;
        }
    },

    // POST: Új autó létrehozása 
    async createCar(carData) {
        try {
            // A fetch API segítségével lekérődnek az adatok a szerverről
            const response = await fetch(BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // A stringlify a JSON objektumot stringgé alakítja
                body: JSON.stringify(carData)
            });
            // Ha a szerver nem válaszol okként, akkor hibaüzenet
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Hiba a mentés során.');
            }
            return await response.json();
        } catch (error) {
            console.error('Hiba a létrehozáskor:', error);
            throw error;
        }
    },

    // PUT: Autó módosítása
    async updateCar(carData) {
        try {
            // A fetch API segítségével lekérődnek az adatok a szerverről
            const response = await fetch(BASE_URL, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(carData)
            });
            // Ha a szerver nem válaszol okként, akkor hibaüzenet
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Nem sikerült a módosítás.');
            }
            return await response.json();
        } catch (error) {
            console.error('Hiba a frissítéskor:', error);
            throw error;
        }
    },

    // DELETE: Autó törlése 
    async deleteCar(id) {
        try {
            // A fetch API segítségével lekérődnek a törlendő adatok a szerverről
            const response = await fetch(`${BASE_URL}/${id}`, {
                method: 'DELETE'
            });
            // Ha a szerver nem válaszol okként, akkor hibaüzenet
            if (!response.ok) throw new Error('A törlés nem sikerült.');
            // A response.ok a szerver válaszát adja vissza
            return response.ok;
        } catch (error) {
            console.error('Hiba a törléskor:', error);
            throw error;
        }
    }
};