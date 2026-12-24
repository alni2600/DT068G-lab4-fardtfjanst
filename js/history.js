"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const returnTripContainer = document.querySelector("#return-trip-container");
const cardContainer = document.querySelector("#my-trip-card-container");

const approveBtn = document.querySelector("#approve-booking");
const editBtn = document.querySelector("#edit-booking");
const deleteHistoryBtn = document.querySelector("#delete");

const returnInput = document.querySelector("#return");
const historySection = document.querySelector("#history");

// Array som innehåller sparade resor
let historyArr = [];

/**
 * Läser in tidigare historik från localStorage.
 */
function loadHistory() {
    
    // Hämta eventuell sparad historik
    const localStorageData = localStorage.getItem("tripCards");

    //om localStorageData är null sätter vi den till en tom array
    if (localStorageData === null){
        return [];
    } else {
        //omvandlar historyArr till JS (redan deklarerad)
        return historyArr = JSON.parse(localStorageData);
    }
}

/**
 * Visar historiken på sidan.
 */
function renderHistory() {
    //rensar den utskrivna historiken så att det inte dubbleras
    historySection.innerHTML = "";

    //Hämtar historiken
    historyArr = loadHistory();

    //om historiken är tom behöver vi inte loopa
    if (historyArr.length === 0){
        historySection.innerHTML = 
         `<p>Du har inga kommande resor.</p>
         <a href="book.html" class="blue-buttons">
            <img src="images/car-white-add.svg" alt="" class="icon-30px">Boka ny resa</a>`;
        return;
    }
    
    //om det finns värden i arrayen loopar vi igenom arrayen
    for (let i = 0; i < historyArr.length; i++) {
       //history är ett div-element i html-koden (historySection i js-koden, deklarerad på rad 21)

       //skapar div och knappar
        const historyDivEl = document.createElement("div");
        
        let returnInfo = "";
        if (historyArr[i].rDate && historyArr[i].rTime) {
            returnInfo = "Returresa: " + historyArr[i].rDate + ", kl. " + historyArr[i].rTime;
        } else {
            returnInfo = "Enkelresa";
        }

        //lägger till innehåll i p-taggen och div-taggen
        historyDivEl.innerHTML = 
        `<h2> ${historyArr[i].weekday}, ${historyArr[i].date}, ${historyArr[i].time}</h2>
         <div class="yellow-card">
            <strong>Från:</strong> ${historyArr[i].from} <br> 
            <strong>Till:</strong> ${historyArr[i].to} <br> 
            <strong>Resenär:</strong> ${historyArr[i].passenger} <br>
            <strong>Hjälpmedel:</strong> ${historyArr[i].aid} <br>
            <strong>Retur:</strong>${returnInfo} <br>
            <button type="button" class="blue-buttons m0 show-map" data-index="${i}"}>Öppna resan i Google maps</button>
            <button type="button" class="blue-buttons m0 edit-trip" data-index="${i}">Ändra resa</button>
            <button type="button" class="blue-buttons m0 cancel-trip" data-index="${i}">Avboka resa</button>
        </div>`
        
        // lägger till p-taggen med innehåll i div-elementet 
        historySection.appendChild(historyDivEl);  
    }
 }

 renderHistory();

/**
 * Raderar hela historiken.
 */
function deleteHistory() {
    // Radera sparad historik från web storage (webbläsarens minne)
    localStorage.clear();

    // Uppdatera arrayen som lagrat studentkorten, tömmer den
    historyArr = [];

    //Laddar om sidan. Den testar alltså historyArr.length === 0, och eftersom arrayen är tom stannar sidan där. 
    renderHistory();
}
