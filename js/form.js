"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const form = document.querySelector("#booking-form");
const fromInput = document.querySelector("#from");  
const toInput = document.querySelector("#to");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const rDateInput = document.querySelector("#rdate");
const rTimeInput = document.querySelector("#rtime");
const otherInfoInput = document.querySelector("#other-info");
const roundTripInput = document.querySelector("#roundtrip");
const onewayInput = document.querySelector("#oneway");
const returnTripContainer = document.querySelector("#return-trip-container");
const cardContainer = document.querySelector("#my-trip-card-container");

const approveBtn = document.querySelector("#approve-booking");
const editBtn = document.querySelector("#edit-booking");

const returnInput = document.querySelector("#return");
const historySection = document.querySelector("#history");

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

// för att kolla om användaren bokar ny resa eller ändrar befintlig
const editIndex = sessionStorage.getItem("editIndex");

// Array som används för felmeddelanden
let errorsArr = [];

// Array som innehåller sparade resor
let historyArr = [];

// Ändrar h1 till Boka ny resa (den kan ha ändrats tidigare)
document.getElementById("h1-book").textContent = "Boka ny resa";


// Kontrollerar om det är en ny resa som ska bokas, eller om användaren ska ändra en befintlig resa
if (editIndex !== null) {
    // ändrar h1 från boka ny resa till ändra resa
    document.getElementById("h1-book").textContent = "Ändra resa";
    // hämtar resa från local storage. Omvandlar från JSON till JS-array. Om det inte finns något används istället en tom array (istället för null om inget giltigt värde finns)
    const trips = JSON.parse(localStorage.getItem("tripCards")) || [];
    // Hämtar en sparad resa på det index som knappen tillhörde. Number omvandlar sträng till siffra. 
    const trip = trips[Number(editIndex)];

    // rensar session storage (behövs för att h1 ska bli "Boka ny resa" senare)
    sessionStorage.removeItem("editIndex");

    if (trip) {
        fromInput.value = trip.from;
        toInput.value = trip.to;
        dateInput.value = trip.date;
        timeInput.value = trip.time;
        otherInfoInput.value = trip.info;
        // hämtar alla passenger, går igenom alla med forEach. När den hittar någon som matcher markeras den radioknappen
        document.querySelectorAll('input[name="passengers"]').forEach(radio => {
            radio.checked = radio.value === trip.passenger;
        });
        document.querySelectorAll('input[name="aid"]').forEach(radio => {
            radio.checked = radio.value === trip.aid;
        });
        if (trip.return === "Lägg till en returresa") {
            roundTripInput.checked = true;
             rDateInput.value = trip.rDate;
            rTimeInput.value = trip.rTime;
        } else {
             onewayInput.checked = true;
        }
        returnTrip();
    }
}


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
    if (timeInput.value === "") {
        errorsArr.push("Vänligen uppge tid för upphämtning.");
    }
    if (roundTripInput.checked) {
        if (rDateInput.value === "") {
            errorsArr.push("Ange datum för returresan.");
    }
        if (rTimeInput.value === "") {
            errorsArr.push("Ange tid för returresan.");
        }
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
    document.getElementById("otherP").innerHTML = `Övrig information: ${otherInfo}`;   
    
    //kollar om radioknappen returresa är ibockad och skriver ut rätt info
    if (onewayInput.checked){
        document.getElementById("returnP").innerHTML = `Enkelresa.`;   
    } else {
        let rDate = rDateInput.value;
        let rTime = rTimeInput.value;
        document.getElementById("returnP").innerHTML = `${rDate}, ${rTime}.`; 
    }

    cardContainer.showModal();
    // flyttar fokus till rutan som öppnas
    approveBtn.focus();
    //tar användaren till toppen av sidan så att bekräftelsen syns
    window.scrollTo({ top: 0, left: 0});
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
    let otherInfo = otherInfoInput.value;
    let passenger = document.querySelector('input[name="passengers"]:checked').value;
    let aid = document.querySelector('input[name="aid"]:checked').value;
    let returnTrip = document.querySelector('input[name="return"]:checked').value;
    let rDate = rDateInput.value;   
    let rTime = rTimeInput.value;
    let veckodag = getWeekday();

    //skapa ett objekt som innehåller informationen från formuläret
    const tripsObject = {
        from: from,
        to: to,
        date: date,
        time: time,
        passenger: passenger,
        aid: aid,
        info: otherInfo,
        return: returnTrip,
        rDate: rDate,
        rTime: rTime,
        weekday: veckodag
    }

    //hämtar historiken i localStorage
    historyArr = loadHistory();

    //kontrollerar om det är ny resa eller om befintlig resa ska ändras
    if (editIndex !== null) {
        // ändra resa = ändrar befintligt index istället för att lägga till nytt objekt i arrayen
        historyArr[Number(editIndex)] = tripsObject;
    } else {
        // ny resa = lägger till objekt/resa sist i arrayen
        historyArr.push(tripsObject);
    }

    //konverterar arrayen till JSON-sträng 
    const historyArrJSON = JSON.stringify(historyArr);

    //sparar i localStorage. Nyckelnamn tripCards och det är informationen i arrayen (i JSON-format) som sparas
    localStorage.setItem("tripCards", historyArrJSON);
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


//varje gång knapparna ändras körs funktionen
roundTripInput.addEventListener("change", returnTrip);
onewayInput.addEventListener("change", returnTrip);
 
// Eventlyssnare - när användaren klickar på "Bekräfta bokning"
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // När formuläret skickas:
    // kör funktionen validateForm som validerar inmatningen och kollar om den är true eller false
    if (validateForm() === true) {
        //om allt är korrekt ifyllt skapas resekortet
        createTripCard();
    } else {
        //om något är fel skrivs felmeddelanden ut på sidan
        displayErrors();
        //tar användaren till toppen av sidan så att felmeddelandena syns
        window.scrollTo({ top: 0, left: 0});
        // flyttar fokus till errorlist vid tangentbordsnavigering/skärmläsning (det görs inte automatiskt)
        errorListUl.focus();
    }
});


approveBtn.addEventListener("click", () => {
    // Lägg till rese-kortet i historiken
    saveHistory();
    //tar användaren till confirmation.html
    window.location.href = "confirmation.html";
});

editBtn.addEventListener("click", () => {
    cardContainer.close();
});

