// let name = prompt("Enter your name");
// console.log("Hello, " + name + "!");
// if(name != null && name != "") {
// window.alert("Hello, " + name + "! Welcome to JavaScript programming.");
// }

// let recordClassName = document.getElementsByClassName("container");
// console.log(recordClassName);

// let input= document.getElementById("nameInput");
// input.value = "John Doe";
// console.log(input.value);
// input.style.color = "red";
// input.style.border = "2px solid red";
// input.style.borderRadius = "5px";

// let newHeading = document.createElement("h1");
// newHeading.textContent = "Welcome to JavaScript!";
// newHeading.setAttribute("id", "mainHeading");
// document.body.appendChild(newHeading);


const input = document.getElementById("nameInput");

input.addEventListener("input", function() {
    console.log(input.value);
});