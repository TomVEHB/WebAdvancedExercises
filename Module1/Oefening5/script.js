'use strict';

let container = document.getElementById('container');
let nav = document.getElementById('navigation');
let headers = document.querySelectorAll('h1, h2');
let navSubheader = document.getElementsByClassName('subHeader');
let navHeader = document.getElementsByClassName('header');

for (const element of headers) {
    console.log(element.tagName);
}

let latestElement = "";
// CONTAINER.CHILDREN => Alle "child elements" van 'Container'.
for (const element of container.children) {
    // eerst gaan we kijken of er een h1 aanwezig is
    if (element.tagName === "H1") {
        // ik maak een ul
        let newElement = document.createElement("ul");
        // mijn laatste h1 zet ik gelijk aan mijn h1
        latestElement = newElement;
        // ik geef een class name aan mijn header. hierdoor wordt hij in de collectie boven opgeslagen.
        newElement.classList.add("header");
        // ik voeg mijn element toe aan de "nav"
        nav.appendChild(newElement);

        newElement.innerText = element.textContent;

    }

    if (element.tagName === "H2") {
        //skip als er geen h1 is
        if(latestElement === ""){
            continue;
        }
        // ik maak een element en geef die meteen een ID voor te navigeren + class voor styling
        let subHeader = document.createElement("il");
        element.id = latestElement.textContent+"/"+element.textContent;
        subHeader.classList.add("subHeader");
        // ik creëer een a en verander de href naar de juist aangemaakt id.
        let link = document.createElement("a");
        link.setAttribute("href", "#"+ latestElement.textContent+"/"+element.textContent);
        link.innerText = element.textContent;
        subHeader.appendChild(link);
        // Ik voeg het toe aan de juist aangemaakt ul element.
        latestElement.appendChild(subHeader);
    }
}

// ik zet alle navSubheaders gelijk aan null
for (const subheader of navSubheader) {
    subheader.style.display = "none";
}

//ik ga luisteren op events om ze aan en uit te zetten.
for (const element of navHeader) {
    element.addEventListener("pointerout", function () {
        for (const subheader of element.children) {
            subheader.style.display = "none";
        }
    });

    element.addEventListener("pointerover", function () {
        for (const subheader of element.children) {
            subheader.style.display = "block";
        }
    });
}