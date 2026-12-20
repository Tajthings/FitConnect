

function onlyLetters(text) {
  for (const ch of text) {
    if (ch === " ") {
      continue;                      
    }
    const lower = ch.toLowerCase();
    if (lower < "a" || lower > "z") {
      return false;
    }
  }
  return true;
}

function onlyDigits(text) {
  for (const ch of text) {
    if (ch < "0" || ch > "9") {
      return false;
    }
  }
  return true;
}


function showError(id, message) {
  document.getElementById(id + "Error").innerText = message;
}



function validateForm() {

  let ok = true;                       


  const ids = ["fullname", "email", "phone", "age", "height","address", "password", "confirmPassword"];
  for (const id of ids) {
    showError(id, "");
  }

  
  const fullname = document.getElementById("fullname").value.trim();

  if (fullname === "") {
    showError("fullname", "Full name can't be empty.");
    ok = false;
  }
  else if (!onlyLetters(fullname)) {
    showError("fullname", "Name can only have letters.");
    ok = false;
  }

  // Email
  const email = document.getElementById("email").value.trim();

  if (email === "") {
    showError("email", "Email can't be empty.");
    ok = false;
  }
 

  
  const phone = document.getElementById("phone").value.trim();

  if (phone === "") {
    showError("phone", "Phone can't be empty.");
    ok = false;
  }
  else if (!onlyDigits(phone)) {
    showError("phone", "Digits only.");
    ok = false;
  }
  else if (phone.length !== 11) {
    showError("phone", "Must be exactly 11 digits.");
    ok = false;
  }
  else if (!phone.startsWith("01")) {
    showError("phone", "Must start with 01.");
    ok = false;
  }

  
  const age = document.getElementById("age").value.trim();

  if (age === "") {
    showError("age", "Age can't be empty.");
    ok = false;
  }
  else if (!onlyDigits(age)) {
    showError("age", "Digits only.");
    ok = false;
  }
  else if (Number(age) < 14 || Number(age) > 90) {
    showError("age", "Age must be 14 to 90.");
    ok = false;
  }

  
  const height = document.getElementById("height").value.trim();
  const heightNumber = height.toLowerCase().trim();

  if (height === "") {
    showError("height", "Height can't be empty.");
    ok = false;
  }
  else if (heightNumber === "" || !onlyDigits(heightNumber)) {
    showError("height", "Write it like 175.");
    ok = false;
  }
  else if (Number(heightNumber) < 100 || Number(heightNumber) > 250) {
    showError("height", "Must be 100 to 250 cm.");
    ok = false;
  }


 


  const address = document.getElementById("address").value;

  if (address === "") {
    showError("address", "Please select your area.");
    ok = false;
  }

 
  const password = document.getElementById("password").value;

  if (password === "") {
    showError("password", "Password can't be empty.");
    ok = false;
  }
  else if (password.length < 8) {
    showError("password", "At least 8 characters.");
    ok = false;
  }


  
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (confirmPassword === "") {
    showError("confirmPassword", "Please confirm your password.");
    ok = false;
  }
  else if (password !== confirmPassword) {
    showError("confirmPassword", "Passwords don't match.");
    ok = false;
  }

  return ok;                             
}





const form = document.getElementById("regform");
const btnSubmit = document.getElementById("btnSubmit");
const formMessage = document.getElementById("formMessage");

btnSubmit.addEventListener("click", async function () {

    formMessage.innerText = "";

    if (validateForm()) {

        let formData = new FormData();

        formData.append("name", document.getElementById("fullname").value.trim());
        formData.append("type", document.getElementById("accounttype").value);
        formData.append("email", document.getElementById("email").value.trim());
        formData.append("phone", document.getElementById("phone").value.trim());
        formData.append("currentGym", "TBA");
        formData.append("age", document.getElementById("age").value.trim());
        formData.append("height", document.getElementById("height").value.trim() + " cm");
        formData.append("pass", document.getElementById("password").value);
        formData.append("address", document.getElementById("address").value);

        let image = document.getElementById("profileImage").files[0];

        formData.append("profileImage", image);

        let response = await fetch("FitConnectForm.php", {
            method: "POST",
            body: formData
        });

        let result = await response.text();

        if (response.ok) {
            formMessage.innerText = result;
            document.getElementById("regform").reset();
        }
        else {
            formMessage.innerText = "Registration failed!";
        }
    }
});