//Q1


var firstName = prompt("First Name:");
var lastName = prompt("Last Name:");
var fullName = firstName + " " + lastName;

document.write("Hello " + fullName);


//Q2


var mobile = prompt("Enter your favorite mobile model:");
document.write("Length: " + mobile.length);


// Q3


var country = "Pakistani";
document.write(country.indexOf("n"));


// Q4


var text = "Hello World";
document.write(text.lastIndexOf("l"));


// Q5


var word = "Pakistani";
document.write(word.charAt(3));


// Q6


var firstName = prompt("First Name:");
var lastName = prompt("Last Name:");

var fullName = firstName.concat(" ", lastName);

document.write("Hello " + fullName);


// Q7


var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");

document.write(newCity);


// Q8


var message = "Ali and Sami are best friends. They play cricket and football together.";

var result = message.replaceAll("and", "&");

document.write(result);


// Q9


var str = "472";
var num = Number(str);

document.write("Value: " + str + "<br>");
document.write("Type: " + typeof str + "<br><br>");

document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num);


// Q10


var userInput = prompt("Enter text:");
document.write(userInput.toUpperCase());


// Q11


var userInput = prompt("Enter text:");

var titleCase =
userInput.charAt(0).toUpperCase() +
userInput.slice(1).toLowerCase();

document.write(titleCase);


// Q12


var num = 35.36;

var result = num.toString().replace(".", "");

document.write(result);


// Q13


var username = prompt("Enter Username:");

if (
    username.includes("@") ||
    username.includes(".") ||
    username.includes(",") ||
    username.includes("!")
) {
    alert("Please enter a valid username");
} else {
    alert("Valid Username");
}


// Q14


var items = ["cake", "apple pie", "cookie", "chips", "patties"];

var search = prompt("Enter item:").toLowerCase();

if (items.indexOf(search) !== -1) {
    document.write(search + " is available");
} else {
    document.write(search + " is not available");
}


// Q15


var password = prompt("Enter Password:");

var hasLetter = /[a-zA-Z]/.test(password);
var hasNumber = /[0-9]/.test(password);

if (
    password.length >= 6 &&
    !/^[0-9]/.test(password) &&
    hasLetter &&
    hasNumber
) {
    alert("Valid Password");
} else {
    alert("Invalid Password");
}


// Q16


var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}


// Q17


var userInput = prompt("Enter text:");

document.write(
    userInput.charAt(userInput.length - 1)
);


// Q18


var str = "The quick brown fox jumps over the lazy dog";

var count = str.toLowerCase().match(/the/g).length;

document.write("Occurrences of 'the': " + count);
