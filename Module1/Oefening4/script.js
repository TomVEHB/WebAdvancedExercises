'use strict';

let clickables = document.getElementsByClassName('clickable');
let reds = document.getElementsByClassName('red');
let greens = document.getElementsByClassName('green');
let blues = document.getElementsByClassName('blue');

function setColor(el, newClass) {
    const currentClass = el.dataset.color;

    if (currentClass) {
        el.classList.remove(currentClass);
    }

    el.classList.add(newClass);
    el.dataset.color = newClass;
    document.getElementById('redCount').innerText = reds.length;
    document.getElementById('blueCount').innerText = blues.length;
    document.getElementById('greenCount').innerText = greens.length;
}

for (const element of clickables) {
    element.addEventListener('click', () => setColor(element, 'blue'));
    element.addEventListener('dblclick', () => setColor(element, 'green'));
    element.addEventListener('mouseenter', () => setColor(element, 'red'));
}


