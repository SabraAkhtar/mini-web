// typing animation
const text = "Welcome to Elite Tech Academy 🚀";
let i = 0;

function typing(){
if(i < text.length){
document.querySelector(".typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,80);
}
}

typing();

// scroll function
function scrollToSection(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// form
function submitForm(e){
e.preventDefault();
alert("Message Sent Successfully 🚀");
}

// mobile menu (simple)
function toggleMenu(){
const nav = document.getElementById("nav");
nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}