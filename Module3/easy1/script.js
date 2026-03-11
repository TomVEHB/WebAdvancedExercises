//#region telOp
function telOp(a, b) {
    return a + b;
}

const telOPArrow = (a,b) => a + b;

console.log(telOPArrow(9,10));
//#endregion

//#region isEvenGetal
function isEvenGetal(getal) {
    return getal % 2 === 0;
}

const isEvenGetalArrow = getal => getal % 2 === 0;
console.log(isEvenGetal(3));
console.log(isEvenGetal(8));
//#endregion


//#region sayHello
function zegHallo() {
    return "Hallo!";
}

const sayHelloArrow = _ => "hallo";
console.log(sayHelloArrow());

// Test je functies hier
const output = document.getElementById('output');
//#endregion
