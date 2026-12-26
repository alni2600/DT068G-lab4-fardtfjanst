"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const returnTripContainer = document.querySelector("#return-trip-container");
const cardContainer = document.querySelector("#my-trip-card-container");
const reCardContainer = document.querySelector("#my-re-trip-card-container");
const cancellationCardContainer = document.querySelector("#approve-cancellation-container")

const approveBtn = document.querySelector("#approve-booking");
const editBtn = document.querySelector("#edit-booking");
const deleteBtn = document.querySelector("#delete");
const cancellationBtn = document.querySelector("#approve-cancellation");
const goBackBtn = document.querySelector("#go-back");

const returnInput = document.querySelector("#return");
const reReturnInput = document.querySelector("#re-return");
const historySection = document.querySelector("#history");
const reHistorySection = document.querySelector("#re-history");

//variabler för att skilja på vanlig resa och återkommande resa
let tripToCancel = null;
let tripTypeToCancel = null;

// Array som innehåller sparade resor och en för återkommande sparade resor
let historyArr = [];
let reHistoryArr = [];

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

function loadReHistory() {
    // Hämta eventuell sparad historik
    const reLocalStorageData = localStorage.getItem("reTripCards");

    //om localStorageData är null sätter vi den till en tom array
    if (reLocalStorageData === null){
        return [];
    } else {
        //omvandlar historyArr till JS (redan deklarerad)
        return reHistoryArr = JSON.parse(reLocalStorageData);
    }
}

/**
 * Visar historiken på sidan.
 */
function renderHistory() {
    //rensar den utskrivna historiken så att det inte dubbleras
    historySection.innerHTML = "";
    reHistorySection.innerHTML = "";

    //Hämtar historiken
    historyArr = loadHistory();
    reHistoryArr = loadReHistory();

    //om historiken är tom behöver vi inte loopa
    if (historyArr.length === 0){
        historySection.innerHTML = 
         `<p>Du har inga kommande resor.</p>
         <a href="book.html" class="blue-buttons">
            <img src="images/car-white-add.svg" alt="" class="icon-30px">Boka ny resa</a>`;
    } else {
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
                <button type="button" class="blue-buttons m0 delete" data-index="${i}">Avboka resa</button>
            </div>`
            
            // lägger till p-taggen med innehåll i div-elementet 
            historySection.appendChild(historyDivEl);  
        }
    }

    // Samma för återkommande resor
    if (reHistoryArr.length === 0){
        reHistorySection.innerHTML = 
         `<p>Du har inga återkommande resor.</p>
         <a href="book-recurrent.html" class="blue-buttons">
            <img src="images/car-white-add.svg" alt="" class="icon-30px">Boka återkommande resa</a>`;
    } else {
        //om det finns värden i arrayen loopar vi igenom arrayen
        for (let i = 0; i < reHistoryArr.length; i++) {

        //skapar div och knappar
            const historyDivEl = document.createElement("div");

            //lägger till innehåll i div-taggen
            historyDivEl.innerHTML = `<div class="yellow-card">
                <strong>Från:</strong> ${reHistoryArr[i].from} <br> 
                <strong>Till:</strong> ${reHistoryArr[i].to} <br> 
                <strong>Upphämtningstid:</strong> ${reHistoryArr[i].time} <br>
                <strong>Vilken/vilka veckodag (ar):</strong> ${reHistoryArr[i].weekdays.join(", ")} <br>
                <strong>Hur ofta:</strong> ${reHistoryArr[i].weekly} <br>
                <button type="button" class="blue-buttons m0 delete" data-index="${i}"><img src="images/close-white.svg" alt="" class="icon-30px">Ta bort resan</button>
            </div>`
            
            // lägger till p-taggen med innehåll i div-elementet 
            reHistorySection.appendChild(historyDivEl); 
        } 
    }
 }

/**
 * Skapar ett kort avbokning 
 */
function createCancelCard() {
    cancellationCardContainer.style.display = "flex";
    //tar användaren till toppen av sidan så att bekräftelsen syns
    window.scrollTo({ top: 0, left: 0});
}

//funktion som avbokar resan
function cancelTrip(i) {
    //på position i tar vi bort 1 objekt
    historyArr.splice(i, 1);
  
    //tar bort resan från localstorage
    localStorage.setItem("tripCards", JSON.stringify(historyArr));

    //skriver ut vilka resor som finns på sidan
    renderHistory();
}
function cancelReTrip(i) {
    //på position i tar vi bort 1 objekt
    reHistoryArr.splice(i, 1);
  
    //tar bort resan från localstorage
    localStorage.setItem("reTripCards", JSON.stringify(reHistoryArr));

    //skriver ut vilka resor som finns på sidan
    renderHistory();
}

function editTrip(i){
    //sparar resans index-nummer tillfälligt i session storage eftersom vi ska byta html-sida och allt laddas om
    sessionStorage.setItem("editIndex", i);
    // flyttar användaren till bokningssidan
    window.location.href = "book.html";
    
}

document.getElementById("history").addEventListener("click", function(event) {

    const button = event.target.closest(".edit-trip");

    if (!button) { return; }

    const i = Number(button.dataset.index);

    editTrip(i);

});

// när användaren trycker på avboka resa i my-trips.html
document.getElementById("history").addEventListener("click", function(event) {
    //hittar knappen som klickades på
    const button = event.target.closest(".delete");
    // kontrollerar att det var en knapp
    if (!button) { return; }
    // hämtar resans index från data-index
    tripToCancel = Number(button.dataset.index);
    // sparar att det var en vanlig resa (inte en återkommande)
    tripTypeToCancel = "ordinary";
    //visar "granska avboknings-rutan"
    createCancelCard();
});

document.getElementById("re-history").addEventListener("click", function(event) {
    const button = event.target.closest(".delete");
    if (!button) { return; }
    tripToCancel = Number(button.dataset.index);
    tripTypeToCancel = "recurrent";
    createCancelCard();
});

cancellationBtn.addEventListener("click", () => {
    //kollar om det är en vanlig eller återkommande resa som ska avbokas
    if (tripToCancel === null) { return; }
    if (tripTypeToCancel === "ordinary") {
        cancelTrip(tripToCancel);
    } else if (tripTypeToCancel === "recurrent") {
        cancelReTrip(tripToCancel);
    }
    //tar användaren till confirmation.html
    window.location.href = "cancellation-confirmation.html";
});

goBackBtn.addEventListener("click", () => {
    // Avbryter avbokningen, tar användaren tillbaka till mina sidor
    cancellationCardContainer.style.display = "none";
    // det sparade indexet nollställs
    tripToCancel = null;
    // nollställer vilken typ av resa det är
    tripTypeToCancel = null;
});

 renderHistory();



