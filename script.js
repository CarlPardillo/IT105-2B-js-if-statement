"use strict";

const okButton = document.getElementById('btn');
const resultParagraph = document.getElementById('result');

okButton.addEventListener('clicker', function() {
    
    let isUserReady = confirm('Are you ready?');
    console.log(isUserReady);
    resultParagraph.textContent = 'User Confirmation Status: ${isUserReady}';

    if (isUserReady){
        alert('User is ready!');
    }

    else {
        alert('User is not ready...');
    }
})