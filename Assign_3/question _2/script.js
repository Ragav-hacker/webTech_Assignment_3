// Dynamic Welcome Message
document.getElementById("welcomeMessage").innerHTML =
    "Welcome to Ragav's Portfolio Website!";

// Alert Message
function showAlert() {
    alert("Welcome to the Student Portfolio!");
}

// Arrays
let skills = ["HTML", "CSS", "JavaScript", "TypeScript", "Django"];

// Display Skills using Loop
let skillList = document.getElementById("skillList");

for (let i = 0; i < skills.length; i++) {
    let li = document.createElement("li");
    li.textContent = skills[i];
    skillList.appendChild(li);
}

// Object
let student = {
    name: "Ragav",
    course: "MCA",
    college: "KSR College"
};

console.log(student);

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    // Name Validation
    if(name === ""){
        alert("Name cannot be empty");
        return;
    }

    // Email Validation
    if(!email.includes("@")){
        alert("Enter valid email");
        return;
    }

    // Phone Validation
    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter valid 10-digit phone number");
        return;
    }

    // Success Message
    alert("Form Submitted Successfully!");
});