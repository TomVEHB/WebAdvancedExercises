'use strict';

const maakBestelling = (drank = "water", snack = "chips")=>{
    return{
        drank,
        snack 
    }
}

console.log(maakBestelling());
console.log(maakBestelling("fanta"));
console.log(maakBestelling("cola", "frisko"));