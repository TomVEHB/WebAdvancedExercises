'use strict';

var body = document.getElementById('Body');
var button = document.getElementById('myButton');
var title = document.getElementById('title');

button.addEventListener('click', function () {
    if (button.innerText === "Dark Mode") {
        body.style.backgroundColor = '#eeeeee';
        title.style.color = '#333333';
        title.innerText = 'Light Mode';
    } else {
        body.style.backgroundColor = '#333333';
        title.style.color = '#fc823c';
        title.innerText = 'Dark Mode';
    }
})