'use strict';

let inputPrice = document.getElementById('productPrice');
let inputName = document.getElementById('productName');
let buttonAddToCart = document.getElementById('addToCart');
let cartList = document.getElementById('cartItems');
let labelTotal = document.getElementById('total');
let buttonsort = document.getElementById('sortByPrice');

let allItems = [];

buttonsort.addEventListener('click',function(){
    sortArray();
});

buttonAddToCart.addEventListener('click', function () {
    addItem();
    updateHtml();
});

function addItem() {
    let price = inputPrice.value;
    let name = inputName.value;

    let newItem = {
        naam: name,
        prijs: parseInt(price)
    };

    allItems.push(newItem);
}

function sortArray(){
    allItems.sort(function (a, b) {
        return a.prijs - b.prijs;
    });

    updateHtml();
}

function updateHtml() {
    cartList.innerHTML = "";
    let som = 0;
    
    for (const element of allItems) {
        cartList.appendChild(createHtmlItem(element));
        som += element.prijs;
    }

    labelTotal.textContent = som;
}

function createHtmlItem(element) {
    let div = document.createElement("div");
    div.classList.add("myDivClass");

    let paragraphName = document.createElement("p");
    paragraphName.textContent = element.naam;
    div.appendChild(paragraphName);

    let paragraphPrice = document.createElement("p");
    paragraphPrice.textContent = element.prijs;
    div.appendChild(paragraphPrice);

    let button = document.createElement("button");
    button.innerText = "DELETE";
    button.addEventListener('click', function () {
        console.log(allItems.indexOf(element));
        allItems.splice(allItems.indexOf(element), 1);
        updateHtml();
    });

    div.appendChild(button);
    return div;
}