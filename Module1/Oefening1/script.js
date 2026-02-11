'use strict'

let username = prompt('Tell me your name..');
let question1 = prompt('What is your favorite programming language?');
let question2 = prompt('How many websites did you build?');
let question3 = prompt('When where you born?');

if(question3 !== '1996'){
    question3 = prompt('You Liar! You have one more chance!');
    alert('Okay I believe you, your name is ' + username + ', and your favorite programming language is '+ question1 + '. You made '+ question2 + ' websites already??.. cool.')
    
}else{
    alert('That\'s true, your name is ' + username + ', and your favorite programming language is '+ question1 + '. You made '+ question2 + ' websites already??.. cool.')
}

