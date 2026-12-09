"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const form = document.querySelector("#booking-form");
const fromInput = document.querySelector("#from");  
const toInput = document.querySelector("#to");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");

// RADIOKNAPPAR - KOMMER DE FUNKA SÅ?
const passengersInput = document.querySelector("#passengers");
const aidInput = document.querySelector("#aid");
const returnInput = document.querySelector("#return");
const cancelTrip = document.querySelector("#cancel-trip");

//TID OCH DATUM
const today = new Date();
const yearToday = today.getFullYear();
const dayToday = today.getDay();
//för att månad och datum alltid ska bestå av två siffror
const monthToday = String(today.getMonth()+1).padStart(2, "0");
const dateToday = String(today.getDate()).padStart(2, "0");
const hourNow = String(today.getHours()).padStart(2, "0");
const minuteNow = String(today.getMinutes()).padStart(2, "0");


//gör att formulärets datumfält börjar med dagens datum och att inget tidigare datum kan väljas
function formStartDates () {
    let today = `${yearToday}-${monthToday}-${dateToday}`;
    //gör att datumet i formuläret börjar från och med idag
    document.getElementById("date").value = today;
    document.getElementById("date").min = today;
}

//gör att formulärets tid anger nuvarande tid
function formStartTime(){
    let now = `${hourNow}:${minuteNow}`;
    document.getElementById("time").value = now;
}

// Array som används för felmeddelanden
let errorsArr = [];

// Array som innehåller sparade resor
let historyArr = [];

//validerar formuläret
function validateForm() {
    //rensa tidigare felmeddelanden
    errorsArr = [];
    errorListUl.innerHTML = "";

    //kontrollerar att alla obligatoriskafält är ifyllda
    if (fromInput.value.trim() === "") {
        errorsArr.push("Vänligen fyll i 'Från'-fältet.");
    }

    if (toInput.value.trim() === "") {
        errorsArr.push("Vänligen fyll i 'Till'-fältet.");
    }

    if (dateInput.value === "") {
        errorsArr.push("Vänligen välj ett avresedatum.");
    }

    if (timeInput.value === "") {
        errorsArr.push("Vänligen välj en upphämtningstid.");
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
    let passenger = passengersInput.value;
    let aid = aidInput.value;
    let returnTrip = returnInput.value;

    //h2-rubriken t.ex. "Fredag 4/12, 2026"
    document.getElementById("dayDateYearH2").innerHTML(`${date} + ${time}`);

    // Lägg till rese-kortet i historiken
    saveHistory();
}


/**
 * Sparar historiken i localStorage.
 */
function saveHistory() {
    // Hämta information från formuläret
    let from = fromInput.value;
    let to = toInput.value;
    let date = dateInput.value;
    let time = timeInput.value;
    let passenger = passengersInput.value;
    let aid = aidInput.value;
    let returnTrip = returnInput.value;

    //skapa ett objekt som innehåller informationen från formuläret
    const tripCardObject = {
        from: from,
        to: to,
        date: date,
        time: time,
        passenger: passenger,
        aid: aid,
        returnTrip: returnTrip
    }

    //hämtar historiken i localStorage
    historyArr = loadHistory();

    //lägger till korten FÖRST i history-arrayen
    historyArr.unshift(tripCardObject);

    //konverterar arrayen till JSON-sträng 
    const historyArrJSON = JSON.stringify(historyArr);

    //sparar i localStorage. Nyckelnamn tripCards och det är informationen i arrayen (i JSON-format) som sparas
    localStorage.setItem("tripCards", historyArrJSON);

    //skriver ut historiken på sidan
    renderHistory();
}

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
        return;
    }
    
    //om det finns värden i arrayen loopar vi igenom arrayen
    for (let i = 0; i < historyArr.length; i++) {
       //history är ett div-element i html-koden (historySection i js-koden, deklarerad på rad 21)

       //skapar <p></p>
        const historyPEl = document.createElement("p");

        //lägger till innehåll i p-taggen
        historyPEl.innerHTML = 
        `Från: ${historyArr[i].from} <br> 
        Till: ${historyArr[i].to} <br> 
        När: ${historyArr[i].date} ${historyArr[i].date}  <br> 
        Resenär: ${historyArr[i].passenger} <br>
        Hjälpmedel: ${historyArr[i].aid} <br>
        returnTrip: ${historyArr[i].returnTrip}`
        
        // lägger till p-taggen med innehåll i vårt div-element
        historySection.appendChild(historyPEl);  
    }
 }



formStartDates();
formStartTime();