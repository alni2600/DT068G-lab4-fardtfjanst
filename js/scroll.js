"use strict";

//"Källa": W3C School

//Väntar till HTML-dokumentet har laddats
$(document).ready(function(){
  // Adderar smooth scrolling på alla länkar (a)
  $("a").on('click', function(event) {

    // Kontrollerar att this.hash har ett värde innan den skrivs över
    if (this.hash !== "") {
      event.preventDefault();

      // lagrar
      const hash = this.hash;

      // Använder jQuery's animate() metod för att scrolla ner på 800ms
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){

        // Add hash (#) to URL when done scrolling (default click behavior)
        window.location.hash = hash;
      });
    } 
  });
});