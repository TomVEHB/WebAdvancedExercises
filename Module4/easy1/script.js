'use strict';
let output = document.getElementById('output');

class Student {
    constructor(naam, vakken) {
        this.naam = naam;
        this.vakken = vakken;
        this.scores = [];
        this.rapport = [];
        this._createName();
    }

    _createName = function () {
        let div = document.createElement('div');
        div.id = this.naam;
        let p = document.createElement("p");
        p.innerText = this.naam;
        p.style.background = "coral";
        output.appendChild(div);
        div.appendChild(p);
        div.style.background = "#c6eaaf";
    }

    voegPuntToe = function (vak, punt) {
        let found = this.vakken.find(x => x == vak);
        if (!found) {
            this.vakken.push(vak);
        }
        this.scores.push({ vak, punt })
    }

    gemiddelde = function () {
        this.rapport = [];
        this.vakken.forEach(vak => {
            let sumScore = 0;

            let newCollection = this.scores.filter(x => x.vak == vak);
            newCollection.forEach(x => sumScore += x.punt);
            let gem = sumScore / newCollection.length;
            this.rapport.push({ vak, gem });
        });
        let div = document.getElementById(this.naam);
        this.rapport.forEach(x => {
            this.createRapport(div, x);

        })


    }

    createRapport = function (div, rapportItem) {

        let newDiv = document.createElement("div");
        newDiv.style.display = "flex";
        newDiv.style.justifyContent = "space-between";
        newDiv.style.width = "200px";
        let p = document.createElement("p");
        p.innerText = rapportItem.vak;
        newDiv.appendChild(p);
        p = document.createElement("p");
        p.innerText = rapportItem.gem;
        newDiv.appendChild(p)
        div.appendChild(newDiv);
    }
}



let student1 = new Student("Tom", ["Biologie", "Frans"])
let student2 = new Student("Fred", ["Biologie", "Frans"])

student1.voegPuntToe("Frans", 2);
student1.voegPuntToe("Nederlands", 7);
student1.voegPuntToe("Frans", 10);
student1.voegPuntToe("Fysica", 4);
student1.voegPuntToe("Biologie", 6);
student1.voegPuntToe("Biologie", 20);
student1.voegPuntToe("Biologie", 10);
student1.voegPuntToe("Biologie", 6);
student1.voegPuntToe("Biologie", 10);
student1.voegPuntToe("Nederlands", 8);




student2.voegPuntToe("Frans", 1);
student2.voegPuntToe("Nederlands", 5);
student2.voegPuntToe("Frans", 3);
student2.voegPuntToe("Fysica", 6);
student2.voegPuntToe("Biologie", 9);
student2.voegPuntToe("Biologie", 10);
student2.voegPuntToe("Nederlands", 3);
student2.voegPuntToe("Esthetica", 7);

student1.gemiddelde();
student2.gemiddelde();