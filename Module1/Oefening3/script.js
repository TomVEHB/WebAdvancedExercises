'use strict';

let specials = document.getElementsByClassName('special');
let second = document.getElementsByTagName('p')[1];

second.style.textDecoration = 'underline';
for (const element of specials) {
    element.style.color = "red";
}