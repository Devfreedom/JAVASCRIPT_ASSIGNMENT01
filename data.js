let fullName = prompt("Enter your full name:");
let words = fullName.split(" ");
let initials = "";
for (let i = 0; i < words.length; i++) {
    initials += words[i][0].toUpperCase() + ".";
}
alert("Your initials are: " + initials);

let sentence = prompt("Enter a sentence:");
let letter = prompt("Enter a letter:");
let positions = [];
for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] === letter) {
        positions.push(i + 1);
    }
}
alert("Letter found at position(s): " + positions);


let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
let combined = firstName.toLowerCase() + lastName.toLowerCase();
let count = combined.length;
let username = combined + "_" + count;
alert("Your username is: " + username);
