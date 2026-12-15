"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const form = document.querySelector("#booking-form");
const fromInput = document.querySelector("#from");  
const toInput = document.querySelector("#to");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const otherInfoInput = document.querySelector("#other-info");
const roundTripInput = document.querySelector("#roundtrip");
const onewayInput = document.querySelector("#oneway");
const returnTripContainer = document.querySelector("#return-trip-container");


const returnInput = document.querySelector("#return");
const cancelTrip = document.querySelector("#cancel-trip");

//TID OCH DATUM. padStart för att månad och datum alltid ska bestå av två siffror
const today = new Date();
const yearToday = today.getFullYear();
const dayToday = today.getDay();
const monthToday = String(today.getMonth()+1).padStart(2, "0");
const dateToday = String(today.getDate()).padStart(2, "0");
const hourNow = String(today.getHours()).padStart(2, "0");
const minuteNow = String(today.getMinutes()).padStart(2, "0");

//ERRORS/VALIDERING
const errorListUl = document.querySelector("#errorlist");

// Array som används för felmeddelanden
let errorsArr = [];

// Array som innehåller sparade resor
let historyArr = [];

//gör att formulärets datumfält börjar med dagens datum och att inget tidigare datum kan väljas
function formMinDate () {
    let today = `${yearToday}-${monthToday}-${dateToday}`;
    //gör att datumet i formuläret börjar från och med idag
    document.getElementById("date").min = today;
}

formMinDate();

//omvandlar dayToday till veckodag på svenska
function getWeekday() {
    const dateInputValue = new Date (dateInput.value);
    const dayNumber = dateInputValue.getDay();
    let weekday = "";
       
    if (dayNumber === 1) {
        weekday = "Måndag";
    } else if (dayNumber === 2) {
        weekday = "Tisdag";
    } else if (dayNumber === 3) {
        weekday = "Onsdag";
    } else if (dayNumber === 4) {
        weekday = "Torsdag";
    } else if (dayNumber === 5) {
        weekday = "Fredag";
    } else if (dayNumber === 6) {
        weekday = "Lördag";
    } else if (dayNumber === 0){
        weekday = "Söndag";
    }
    return weekday;
}

// funktion för att visa returrese-fältet
function returnTrip (){
    //kollar om radioknappen returresa är ibockad
    if (roundTripInput.checked){
        //om den är det visas datum och tid för returresa
        returnTripContainer.style.display = "flex";
    } else {
        //annars blir den dold, som den var från början
        returnTripContainer.style.display = "none";
    }
}

returnTrip();

//validerar formuläret
function validateForm() {
    //rensa tidigare felmeddelanden
    errorsArr = [];
    errorListUl.innerHTML = "";

    //kontrollerar att alla obligatoriskafält är ifyllda
    if (fromInput.value.trim() === "") {
        errorsArr.push("Vänligen fyll i en adress i 'Från'-fältet.");
    }

    if (toInput.value.trim() === "") {
        errorsArr.push("Vänligen fyll i en adress i 'Till'-fältet.");
    }
    if (dateInput.value === "") {
        errorsArr.push("Vänligen uppge datum för avresa.");
    }
    if (dateInput.value === "") {
        errorsArr.push("Vänligen uppge tid för upphämtning.");
    }

    //visa felmeddelanden
    if (errorsArr.length > 0) {
        return false; // Valideringen misslyckades
    } else {
        return true; // Valideringen lyckades, fälten ifyllda
    }
}


function displayErrors() {
    //loopar igenom errors-arrayen
    for (let i = 0; i < errorsArr.length; i++) {
        //Skapar ett li-element för varje felmeddelande
        const liEl = document.createElement("li");
        
        //skapar en textnod med felmeddelandet som hämtas från errors-arrayen
        let errorText = document.createTextNode(errorsArr[i]);
        
        //lägger till felmeddelandet i li-elementet
        liEl.appendChild(errorText);   
        
        //lägger till li-elementet i ul-elementet
        errorListUl.appendChild(liEl);
    }
}


/**
 * Skapar ett kort med en resa 
 */
function createTripCard() {
   // Hämta information från formuläret
    let from = fromInput.value;
    let to = toInput.value;
    let date = dateInput.value;
    let time = timeInput.value;
    let otherInfo = otherInfoInput.value;
    const passengers = document.querySelector('input[name="passengers"]:checked').value;
    const aid = document.querySelector('input[name="aid"]:checked').value;

    let veckodag = getWeekday();

    //h2-rubriken t.ex. "Fredag 4/12, 2026"
    document.getElementById("dayDateYearH2").innerHTML = `${veckodag}, ${date}, kl. ${time}.`;
    document.getElementById("fromP").innerHTML = `Från: ${from}.`;
    document.getElementById("toP").innerHTML = `Till: ${to}.`;
    document.getElementById("passengerP").innerHTML = `Resenär(er): ${passengers}.`;
    document.getElementById("aidP").innerHTML = `Hjälpmedel: ${aid}.`;
    document.getElementById("otherP").innerHTML = `Övrig information: ${otherInfo}.`;   
    
    // Lägg till rese-kortet i historiken
    // saveHistory();
}


/**
 * Sparar historiken i localStorage.
 */
// function saveHistory() {
//     // Hämta information från formuläret
//     let from = fromInput.value;
//     let to = toInput.value;
//     let date = dateInput.value;
//     let time = timeInput.value;
//     let passenger = passengersInput.value;
//     let aid = aidInput.value;
//     let returnTrip = returnInput.value;

//     //skapa ett objekt som innehåller informationen från formuläret
//     const tripCardObject = {
//         from: from,
//         to: to,
//         date: date,
//         time: time,
//         passenger: passenger,
//         aid: aid,
//         returnTrip: returnTrip
//     }

    //hämtar historiken i localStorage
    // historyArr = loadHistory();

    //lägger till korten FÖRST i history-arrayen
    // historyArr.unshift(tripCardObject);

    //konverterar arrayen till JSON-sträng 
    // const historyArrJSON = JSON.stringify(historyArr);

    //sparar i localStorage. Nyckelnamn tripCards och det är informationen i arrayen (i JSON-format) som sparas
    // localStorage.setItem("tripCards", historyArrJSON);

    //skriver ut historiken på sidan
//     renderHistory();
// }

/**
 * Läser in tidigare historik från localStorage.
 */
// function loadHistory() {
    
//     // Hämta eventuell sparad historik
//     const localStorageData = localStorage.getItem("tripCards");

//     //om localStorageData är null sätter vi den till en tom array
//     if (localStorageData === null){
//         return [];
//     } else {
//         //omvandlar historyArr till JS (redan deklarerad)
//         return historyArr = JSON.parse(localStorageData);
//     }
// }

/**
 * Visar historiken på sidan.
 */
// function renderHistory() {
//     //rensar den utskrivna historiken så att det inte dubbleras
//     historySection.innerHTML = "";

//     //Hämtar historiken
//     historyArr = loadHistory();

    //om historiken är tom behöver vi inte loopa
//     if (historyArr.length === 0){
//         return;
//     }
    
//     //om det finns värden i arrayen loopar vi igenom arrayen
//     for (let i = 0; i < historyArr.length; i++) {
//        //history är ett div-element i html-koden (historySection i js-koden, deklarerad på rad 21)

//        //skapar <p></p>
//         const historyPEl = document.createElement("p");

//         //lägger till innehåll i p-taggen
//         historyPEl.innerHTML = 
//         `Från: ${historyArr[i].from} <br> 
//         Till: ${historyArr[i].to} <br> 
//         När: ${historyArr[i].date} ${historyArr[i].date}  <br> 
//         Resenär: ${historyArr[i].passenger} <br>
//         Hjälpmedel: ${historyArr[i].aid} <br>
//         returnTrip: ${historyArr[i].returnTrip}`
        
//         // lägger till p-taggen med innehåll i vårt div-element
//         historySection.appendChild(historyPEl);  
//     }
//  }


//varje gång knapparna ändras körs funktionen
roundTripInput.addEventListener("change", returnTrip);
 
// Eventlyssnare - när användaren klickar på "Bekräfta bokning"
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // När formuläret skickas:
    // kör funktionen validateForm som validerar inmatningen och kollar om den är true eller false
    if (validateForm() === true) {
        //om allt är korrekt ifyllt skapas studentkortet (saveHistory() körs också i createStudentCard())
        createTripCard();
    } else {
        //om något är fel skrivs felmeddelanden ut på sidan
        displayErrors();
    }
});
