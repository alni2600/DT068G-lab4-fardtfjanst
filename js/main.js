"use strict";

//MENYN - hämtar från DOM och lagrar i variabler
const burgerMenu = document.getElementById("burger-menu");
const navUlEl = document.getElementById("nav-ul");

//visar menyfältet vid klick på hamburgerikon
function displayMenu () {
    //lägger till en klass som gör att menyn visas eller döljs med css
    navUlEl.classList.toggle("is-open");
    //kontrollerar om menyn är stängd eller öppen
    burgerMenu.setAttribute("aria-expanded", navUlEl.classList.contains("is-open"));
}

//eventlyssnare på meny-klick
burgerMenu.addEventListener("click", event => {
    event.preventDefault();
    displayMenu();
})

