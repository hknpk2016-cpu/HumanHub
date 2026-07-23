const form = document.getElementById("volunteerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const cnicInput = document.getElementById("cnic");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const cityInput = document.getElementById("city");
const categoryInput = document.getElementById("category");
const availabilityInput = document.getElementById("availability");
const experienceInput = document.getElementById("experience");

const progressBar = document.getElementById("progressBar");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const volunteerID = document.getElementById("volunteerID");

const charCount = document.getElementById("charCount");

const skillError = document.getElementById("skillError");
const termsError = document.getElementById("termsError");

volunteerID.innerHTML =
"VH-" + Math.floor(1000 + Math.random() * 9000);

function updateClock(){

    const now = new Date();

    document.getElementById("clock").innerHTML =
    now.toLocaleString();

}

setInterval(updateClock,1000);

updateClock();

experienceInput.addEventListener("input",()=>{

    charCount.innerHTML =
    experienceInput.value.length;

    updateProgress();

});

document
.getElementById("darkModeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle("dark-theme");

});

function setError(input,message){

    input.classList.remove("is-valid");
    input.classList.add("is-invalid");

    input.nextElementSibling.innerHTML = message;

}

function setSuccess(input){

    input.classList.remove("is-invalid");
    input.classList.add("is-valid");

    input.nextElementSibling.innerHTML = "";

}

function validateName(){

    const regex=/^[A-Za-z ]{3,}$/;

    if(!regex.test(nameInput.value.trim())){

        setError(nameInput,
        "Enter a valid full name.");

        return false;

    }

    setSuccess(nameInput);

    return true;

}

function validateEmail(){

    const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(emailInput.value.trim())){

        setError(emailInput,
        "Invalid Email Address.");

        return false;

    }

    setSuccess(emailInput);

    return true;

}

function validatePhone(){

    const regex=/^03[0-9]{9}$/;

    if(!regex.test(phoneInput.value.trim())){

        setError(phoneInput,
        "Phone must be 11 digits.");

        return false;

    }

    setSuccess(phoneInput);

    return true;

}

function validateCNIC(){

    const regex=/^[0-9]{5}-[0-9]{7}-[0-9]{1}$/;

    if(!regex.test(cnicInput.value.trim())){

        setError(cnicInput,
        "CNIC Format Invalid.");

        return false;

    }

    setSuccess(cnicInput);

    return true;

}

function validateAge(){

    const age = Number(ageInput.value);

    if(age <18 || age>60){

        setError(ageInput,
        "Age should be between 18 and 60.");

        return false;

    }

    setSuccess(ageInput);

    return true;

}

function validateSelect(select){

    if(select.value==""){

        setError(select,"Required");

        return false;

    }

    setSuccess(select);

    return true;

}

function validateExperience(){

    if(experienceInput.value.trim().length<20){

        setError(experienceInput,
        "Minimum 20 characters.");

        return false;

    }

    setSuccess(experienceInput);

    return true;

}

function validateSkills(){

    const checked =
    document.querySelectorAll(
    ".checkbox-group__grid input:checked");

    if(checked.length==0){

        skillError.innerHTML =
        "Select at least one skill.";

        return false;

    }

    skillError.innerHTML="";

    return true;

}

function validateTerms(){

    if(!document.getElementById("terms").checked){

        termsError.innerHTML =
        "Accept Terms & Conditions.";

        return false;

    }

    termsError.innerHTML="";

    return true;

}

const fields=[

nameInput,
emailInput,
phoneInput,
cnicInput,
ageInput,
genderInput,
cityInput,
categoryInput,
availabilityInput,
experienceInput

];

fields.forEach(field=>{

field.addEventListener("input",updateProgress);

field.addEventListener("change",updateProgress);

});

function updateProgress(){

let completed=0;

fields.forEach(field=>{

if(field.value.trim()!=""){

completed++;

}

});

const percent=(completed/fields.length)*100;

progressBar.style.width=percent+"%";

}

nameInput.addEventListener("keyup",validateName);

emailInput.addEventListener("keyup",validateEmail);

phoneInput.addEventListener("keyup",validatePhone);

cnicInput.addEventListener("keyup",validateCNIC);

ageInput.addEventListener("keyup",validateAge);

form.addEventListener("submit",function(e){

e.preventDefault();

const valid=

validateName() &&
validateEmail() &&
validatePhone() &&
validateCNIC() &&
validateAge() &&
validateSelect(genderInput) &&
validateSelect(cityInput) &&
validateSelect(categoryInput) &&
validateSelect(availabilityInput) &&
validateExperience() &&
validateSkills() &&
validateTerms();

if(valid){

popup.style.display="flex";

form.reset();

progressBar.style.width="0%";

charCount.innerHTML="0";

volunteerID.innerHTML=
"VH-"+Math.floor(1000+Math.random()*9000);

}

});

closePopup.addEventListener("click",()=>{

popup.style.display="none";

});