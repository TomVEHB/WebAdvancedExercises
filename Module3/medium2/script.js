// Maak een functie verwerkScore met:

// naam parameter (default: "Onbekend")
// score parameter (default: 0)
// Valideer de input:

// Check of score een geldig nummer is
// Check of naam niet leeg is
// Return een scoreobject
'use strict';


const verwerkScore = (naam = "Onbekend", score = 0) => {
    return {
        naam: naam || "Onbekend",
        score: score || 0
    };
};
const voegScoreToe = () => {
   console.log( verwerkScore(document.getElementById('playerName').value, document.getElementById('score').value));
};