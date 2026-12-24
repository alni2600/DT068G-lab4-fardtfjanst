"use strict";

//funktion som visar Google Maps med de angivna platserna
function showMap(i) {
    //läser av värdena från input-fälten 
    const fromInputEl = historyArr[i].from;  
    const toInputEl = historyArr[i].to;

    //Kontrollerar att fälten inte är tomma 
    if (fromInputEl.trim() === "" || toInputEl.trim() === "") {
        alert("Vänligen fyll i både 'Från' och 'Till' fälten.");
        return;
    }

    //Läser av värdena från input-fälten och skapar en URL för Google Maps med dessa värden
    // encodeURIComponent förvandlar inputdatan till en URL-kompatibel sträng
    const mapsUrl = "https://www.google.com/maps/dir/?api=1&origin="
        + encodeURIComponent(fromInputEl)
        + "&destination="
        + encodeURIComponent(toInputEl);

        // Öppnar Google Maps i en ny flik med de angivna platserna
        window.open(mapsUrl, "_blank");
}

document.getElementById("history").addEventListener("click", function(event) {

    const button = event.target.closest(".show-map");

    if (!button) return;

    const i = Number(button.dataset.index);

    showMap(i);

});

//funktion som avbokar resan
function cancelTrip(i) {
    //på position i tar vi bort 1 objekt
    historyArr.splice(i, 1);
  
    //tar bort resan från localstorage
    localStorage.setItem("tripCards", JSON.stringify(historyArr));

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

document.getElementById("history").addEventListener("click", function(event) {

    const button = event.target.closest(".cancel-trip");

    if (!button) { return; }

    const i = Number(button.dataset.index);

    cancelTrip(i);

});