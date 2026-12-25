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

