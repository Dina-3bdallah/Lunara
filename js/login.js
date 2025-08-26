let email = document.querySelector("#email");
let password = document.querySelector("#password");
let loginBtn = document.querySelector("#login-btn");

loginBtn.addEventListener("click", function(e) {
    e.preventDefault();

    let getEmail = localStorage.getItem("email");
    let getPassword = localStorage.getItem("password");

    if (email.value === "" || password.value === "") {
        alert("Please fill in all fields");
    } else {
        if (
            getEmail && getEmail.trim() === email.value &&
            getPassword && getPassword.trim() === password.value
        ) {
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);
        } else {
            alert("Email or password is incorrect");
        }
    }
});
