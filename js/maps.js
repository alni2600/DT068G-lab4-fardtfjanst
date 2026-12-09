"use strict";

//hämtar från html och lagrar i variabler
const showMapButton = document.getElementById("show-map");

//funktion som visar Google Maps med de angivna platserna
function showMap() {
    //läser av värdena från input-fälten 
    const fromInputEl = document.getElementById("from").value;  
    const toInputEl = document.getElementById("to").value;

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

// Om användaren klickar på "Visa karta" så körs showMap-funktionen
showMapButton.addEventListener("click", showMap);