
import { supabase } from "./supabase.js";

// Display messages on the page
function showMessage(elementId, message, isError = false) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.style.color = isError ? "#ef4444" : "#22c55e";
}

// GOOGLE SIGNUP / LOGIN
const googleSignupButton = document.getElementById("google-signup");

if (googleSignupButton) {
    googleSignupButton.addEventListener("click", async () => {
        googleSignupButton.disabled = true;
        googleSignupButton.textContent = "Connecting to Google...";

        try {
            // Redirect back to the dashboard after authentication
            const redirectUrl = new URL(
                "dashboard.html",
                window.location.href
            ).href;

            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: redirectUrl
                }
            });

            if (error) {
                showMessage("signup-message", error.message, true);
                googleSignupButton.disabled = false;
                googleSignupButton.textContent = "Continue with Google";
            }

        } catch (error) {
            showMessage("signup-message", error.message, true);
            googleSignupButton.disabled = false;
            googleSignupButton.textContent = "Continue with Google";
        }
    });
}

// Show or hide passwords
document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
        const inputId = button.getAttribute("data-toggle");
        const input = document.getElementById(inputId);

        if (!input) return;

        input.type = input.type === "password" ? "text" : "password";
    });
});

// EMAIL SIGNUP
const signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const password = document.getElementById("signup-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const agreeTerms = document.getElementById("agree-terms").checked;

        if (password.length < 8) {
            showMessage("signup-message", "Password must be at least 8 characters.", true);
            return;
        }

        if (password !== confirmPassword) {
            showMessage("signup-message", "Passwords do not match.", true);
            return;
        }

        if (!agreeTerms) {
            showMessage("signup-message", "Please accept the terms and conditions.", true);
            return;
        }

        showMessage("signup-message", "Creating your account...");

        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: fullName
                }
            }
        });

        if (error) {
            showMessage("signup-message", error.message, true);
            return;
        }

        if (data.session) {
            showMessage("signup-message", "Account created successfully!");

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1500);

        } else {
            showMessage(
                "signup-message",
                "Account created! Please check your email to verify your account."
            );
        }
    });
}

// EMAIL LOGIN
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        showMessage("login-message", "Logging in...");

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            showMessage("login-message", error.message, true);
            return;
        }

        showMessage("login-message", "Login successful!");

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    });
}

// FORGOT PASSWORD PLACEHOLDER
const forgotPassword = document.getElementById("forgot-password");

if (forgotPassword) {
    forgotPassword.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Password recovery will be connected next.");
    });
}
