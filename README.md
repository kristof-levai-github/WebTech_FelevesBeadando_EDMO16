# WebTech_FelevesBeadando_EDMO16

# Autó nyilvántartás – Webtechnológiák alapjai beadandó

Egyszerű, többoldalas webes alkalmazás autók listázására, létrehozására, szerkesztésére és törlésére. A háttérben egy távoli REST API szolgálja ki az adatokat.

**Hallgató:** Lévai Kristóf Zalán  
**Neptun kód:** EDMO16  
**Tárgy:** GEIAL33H-B2

## Funkciók

- **Lista (`index.html`):** szerverről betöltött autók kártyás megjelenítése
- **Keresés és szűrés:** márka/modell szöveges keresés; típus szerint: összes / elektromos / hagyományos
- **Új autó (`create.html`):** űrlap + validáció, majd POST a szerverre
- **Részletek (`details.html?id=…`):** egy autó adatlapja; szerkesztés és törlés
- **Szerkesztés (`edit.html`):** meglévő rekord módosítása PUT-tal

## Tech Stack

- **HTML5**, **CSS** (`style.css`), **JavaScript**
- **`fetch` API** a szerverrel való kommunikációhoz
- Nincs build lépés vagy csomagkezelő — a böngésző közvetlenül tölti a fájlokat

## Projektstruktúra
```
Beadando_EDMO16/
├── index.html
├── create.html
├── details.html
├── edit.html
├── style.css
└── js/
    ├── api.js
    └── app.js
```

## Backend / API

Az adatok a következő bázis URL-en érhetők el (a Neptun kód a `js/api.js` fájlban van beállítva):

`https://iit-playground.arondev.hu/api/EDMO16/car`

- **GET** `…/car` — összes autó  
- **GET** `…/car/{id}` — egy autó  
- **POST** `…/car` — létrehozás  
- **PUT** `…/car` — frissítés (a kérés törzsében az adatokkal)  
- **DELETE** `…/car/{id}` — törlés  
