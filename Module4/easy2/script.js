// maak een Product class met een constructor die naam, prijs en voorraad parameters accepteert
// Zorg dat de prijs property niet onder 0 kan komen door een setter te gebruiken
// Zorg dat de voorraad property niet onder 0 kan komen door een setter te gebruiken
// Maak een getter verkoopprijs die de prijs plus 21% BTW teruggeeft
// Maak een getter beschikbaar die true teruggeeft als er voorraad is
// Creëer minstens drie verschillende producten met verschillende eigenschappen
// Toon per product de naam, prijs, verkoopprijs en beschikbaarheid in de 'output' div

'use strict';

class Product {
    constructor(naam, prijs, voorraad) {
        this.naam = naam;
        this.prijs = prijs;
        this.voorraad = voorraad;
    }

    set Prijs(value) {
        if (value < 0) {
            this.prijs = 0;
        } else {
            this.prijs = value;
        }
    }

    Gebruik = function () {
        if (this.voorraad === 0) {
            alert("not possble");
            return;
        }

        this.voorraad--;
        console.log(`${this.naam} only has ${this.voorraad} left`)
    }

    get verkoopPrijs() {
        return this.prijs * 1.21;
    }

    get isInStock() {
        return this.voorraad > 0;
    }
}



let product1 = new Product("product1", 34, 14)
let product2 = new Product("product2", 3, 5)
let product3 = new Product("product3", 12, 6)

console.log(product3.isInStock);

product3.Gebruik();
product3.Gebruik();
console.log(product3.isInStock);
product3.Gebruik();
product3.Gebruik();
product3.Gebruik();
product3.Gebruik();

console.log(product3.isInStock);
console.log(product3.verkoopPrijs);