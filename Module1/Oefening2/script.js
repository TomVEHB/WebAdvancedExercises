'use strict';
let div = document.getElementById('loadingMessage');
window.addEventListener('load', function(){
    div.innerText = "Welcome!!";
    setTimeout(() => {
        div.remove();
    }, 2000);
});