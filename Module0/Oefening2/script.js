'use strict';

var allInputs = document.getElementsByTagName('input');
var calculatedValue = document.getElementById('Uitkomst');

document.getElementById('myButton').addEventListener('click', function () {
    var number = 0;
    for (const inputField of allInputs) {
        number += parseInt(inputField.value);
    }

    calculatedValue.innerText = number;
});