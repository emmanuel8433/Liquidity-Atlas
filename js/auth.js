

// Password visibility controls

const toggleButtons = document.querySelectorAll("[data-toggle]");

toggleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const inputId = button.getAttribute("data-toggle");

        const passwordInput = document.getElementById(inputId);

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            button.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            button.textContent = "Show";

        }

    });

});


// Login form

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = document.getElementById("login-message");

        message.textContent =
            "Your form is valid. Real login authentication will be connected later.";

    });

}


// Sign-up form

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password =
            document.getElementById("signup-password").value;

        const confirmPassword =
            document.getElementById("confirm-password").value;

        const message =
            document.getElementById("signup-message");

        if (password !== confirmPassword) {

            message.textContent = "Your passwords do not match.";

            return;

        }

        message.textContent =
            "Registration form validated! Real account creation will be connected later.";

    });

}


// Forgot password placeholder

const forgotPassword =
    document.getElementById("forgot-password");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function(event) {

        event.preventDefault();

        alert("Password recovery will be available when authentication is connected.");

    });

}
