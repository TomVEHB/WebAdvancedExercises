'use strict';

let knop = document.getElementById('myButton');

let tekst = document.getElementById('Tekst');

let inputs = document.getElementsByClassName('inputNumber');
let total = 0;


knop.addEventListener('pointerenter', function(){
    knop.style.color = "pink";
});

knop.addEventListener('pointerleave', function(){
    knop.style.color = "black";
});

knop.addEventListener('click',function(){
    
    for (const element of inputs) {
        if (element.value !== "") {
            let value = parseInt(element.value);
            console.log(element.value);
            total += value;

            console.log(total);
            continue;
        }
    }

    if(total != undefined){
        tekst.innerText = total;
    }
});