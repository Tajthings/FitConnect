document.getElementById("loginform").addEventListener("submit", async function (e) {

    e.preventDefault();   

    let formData = new FormData();
    formData.append("email", document.getElementById("email").value.trim());
    formData.append("pass", document.getElementById("password").value);

    let response = await fetch("login.php", {
        method: "POST",
        body: formData
    });

    let user = await response.json();


    if (user.Type === "Gymmer") {
        window.location.href = "home.php";
    }
    else if (user.Type === "GymManager") {
        window.location.href = "GymMan-Home.php";
    }
    else if (user.Type === "Trainer") {
    window.location.href = "trainer-home.php";
    }
     else if (user.Type === "admin") {
    window.location.href = "Admin-Insert.html";
    }
    else {
        alert("Email or pass is not incorrect");
    }
});