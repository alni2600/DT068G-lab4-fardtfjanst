"use strict";

//LOCAL STORAGE FORM - hämtar från DOM 
const reForm = document.querySelector("#re-booking-form");
const reFromInput = document.querySelector("#re-from");  
const reToInput = document.querySelector("#re-to");
const reTimeInput = document.querySelector("#re-time");
const reOtherInfoInput = document.querySelector("#re-other-info");
const reCardContainer = document.querySelector("#my-re-trip-card-container");

const reApproveBtn = document.querySelector("#re-approve-booking");
const reEditBtn = document.querySelector("#re-edit-booking");

const reReturnInput = document.querySelector("#re-return");
const reHistorySection = document.querySelector("#re-history");

//ERRORS/VALIDERING
const reErrorListUl = document.querySelector("#re-errorlist");

// för att kolla vilken resa knappen tillhör
const reEditIndex = sessionStorage.getItem("re-editIndex");

// Array som används för felmeddelanden
let reErrorsArr = [];

// Array som innehåller sparade resor
let reHistoryArr = [];

//omvandlar de icheckade rutorna till en array, hämtar value från varje ikryssad checkbox.
let weekdaysArr = [];

//validerar formuläret
function validateReForm() {
    //rensa tidigare felmeddelanden
    reErrorsArr = [];
    reErrorListUl.innerHTML = "";

    const checkedDays = document.querySelectorAll('input[name="weekdays"]:checked');

    //kontrollerar att alla obligatoriskafält är ifyllda
    if (reFromInput.value.trim() === "") {
        reErrorsArr.push("Vänligen fyll i en adress i 'Från'-fältet.");
    }

    if (reToInput.value.trim() === "") {
        reErrorsArr.push("Vänligen fyll i en adress i 'Till'-fältet.");
    }
    if (reTimeInput.value === "") {
        reErrorsArr.push("Vänligen uppge tid för upphämtning.");
    }
    if (checkedDays.length === 0){
        reErrorsArr.push("Vänligen välj minst en veckodag.");
    }

    //visa felmeddelanden
    if (reErrorsArr.length > 0) {
        return false; // Valideringen misslyckades
    } else {
        return true; // Valideringen lyckades, fälten ifyllda
    }
}


function displayReErrors() {
    //loopar igenom errors-arrayen
    for (let i = 0; i < reErrorsArr.length; i++) {
        //Skapar ett li-element för varje felmeddelande
        const liEl = document.createElement("li");
        
        //skapar en textnod med felmeddelandet som hämtas från errors-arrayen
        let errorText = document.createTextNode(reErrorsArr[i]);
        
        //lägger till felmeddelandet i li-elementet
        liEl.appendChild(errorText);   
        
        //lägger till li-elementet i ul-elementet
        reErrorListUl.appendChild(liEl);
    }
}


/**
 * Skapar ett kort med en resa 
 */
function createReTripCard() {
    //rensar tidigare kort
    weekdaysArr = [];

   // Hämta information från formuläret
    let from = reFromInput.value;
    let to = reToInput.value;
    let time = reTimeInput.value;
    let otherInfo = reOtherInfoInput.value;
    let weekly = document.querySelector('input[name="weekly"]:checked').value;
    // alla ickeckade veckodagar
    const checkedDays = document.querySelectorAll('input[name="weekdays"]:checked');

    // omvandlar till en array, hämtar varje icheckad rutas value (=veckodag) och sparar det i arrayen
    weekdaysArr = Array.from(checkedDays).map(day => day.value);

    document.getElementById("fromP").innerHTML = `Från: ${from}.`;
    document.getElementById("toP").innerHTML = `Till: ${to}.`;
    document.getElementById("timeP").innerHTML = `Upphämntingstid: ${time}.`;
    document.getElementById("weekdaysP").textContent = weekdaysArr.join(", ");
    document.getElementById("weeklyP").innerHTML = `Hur ofta: ${weekly}.`;
    document.getElementById("otherP").innerHTML = `Övrig information: ${otherInfo}`;   

    reCardContainer.style.display = "flex";
    //tar användaren till toppen av sidan så att bekräftelsen syns
    window.scrollTo({ top: 0, left: 0});
}

/**
 * Sparar historiken i localStorage.
 */
function saveReHistory() {
    // Hämta information från formuläret
    let from = reFromInput.value;
    let to = reToInput.value;
    let time = reTimeInput.value;
    let otherInfo = reOtherInfoInput.value;
    let weekly = document.querySelector('input[name="weekly"]:checked').value;
      // alla ickeckade veckodagar
    const checkedDays = document.querySelectorAll('input[name="weekdays"]:checked');

    // omvandlar till en array, hämtar varje icheckad rutas value (=veckodag) och sparar det i arrayen
    weekdaysArr = Array.from(checkedDays).map(day => day.value);


    //skapa ett objekt som innehåller informationen från formuläret
    const reTripsObject = {
        from: from,
        to: to,
        time: time,
        weekly: weekly,
        weekdays: weekdaysArr,
        info: otherInfo,
    }

    //hämtar historiken i localStorage
    reHistoryArr = loadReHistory();

    // ny resa = lägger till objekt/resa sist i arrayen
    reHistoryArr.push(reTripsObject);

    //konverterar arrayen till JSON-sträng 
    const reHistoryArrJSON = JSON.stringify(reHistoryArr);

    //sparar i localStorage. Nyckelnamn tripCards och det är informationen i arrayen (i JSON-format) som sparas
    localStorage.setItem("reTripCards", reHistoryArrJSON);
}

/**
 * Läser in tidigare historik från localStorage.
 */
function loadReHistory() {
    
    // Hämta eventuell sparad historik
    const localStorageData = localStorage.getItem("reTripCards");

    //om localStorageData är null sätter vi den till en tom array
    if (localStorageData === null){
        return [];
    } else {
        //omvandlar historyArr till JS (redan deklarerad)
        return reHistoryArr = JSON.parse(localStorageData);
    }
}
 
// Eventlyssnare - när användaren klickar på "Bekräfta bokning"
reForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // När formuläret skickas:
    // kör funktionen validateForm som validerar inmatningen och kollar om den är true eller false
    if (validateReForm() === true) {
        //om allt är korrekt ifyllt skapas resekortet
        createReTripCard();
    } else {
        //om något är fel skrivs felmeddelanden ut på sidan
        displayReErrors();
        // gör att felmeddelanden fokuseras även för skärmläsare och tangentbordsnavigering 
        reErrorListUl.focus();
        //tar användaren till toppen av sidan så att felmeddelandena syns
        window.scrollTo({ top: 0, left: 0});
    }
});


reApproveBtn.addEventListener("click", () => {
    // Lägg till rese-kortet i historiken
    saveReHistory();
    //tar användaren till confirmation.html
    window.location.href = "confirmation.html";
});

reEditBtn.addEventListener("click", () => {
    reCardContainer.style.display = "none";
});

