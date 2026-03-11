'use strict';

function changeColor(color, callback) {
    document.body.style.backgroundColor = color;
    setTimeout(() => {
        callback();
    }, 1000);
};

document.getElementById('startButton').addEventListener('click', function () {
    changeColor("red", function () {
            changeColor("blue", function () {
                changeColor("green", function () {
                    console.log("done");
                });
            });
        });
});