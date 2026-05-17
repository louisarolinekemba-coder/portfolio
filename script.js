

let titre = document.getElementById("titre");
let button = document.getElementById("btn");
let cards = document.getElementById("cards");
let liste = document.getElementById("liste");
let Cards = document.getElementById("Cards");
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark");

});
button.addEventListener("click", function(){
    

    alert("Bouton cliqué!");
    titre.innerHTML = "Kemba Louisa Roline";
    titre.style.color = "red";
        if(cards.style.display =="none") {
        cards.style.display = "block";
    }
    else
    {
        cards.style.display = "none";
    }




});

