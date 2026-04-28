const form = document.getElementById("registerForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Auto check when typing
username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmailInput);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);

// Also check when clicking Sign Up
form.addEventListener("submit", function(event) {
    event.preventDefault();

    validateUsername();
    validateEmailInput();
    validatePassword();
    validateConfirmPassword();

    if (
        validateUsername() &&
        validateEmailInput() &&
        validatePassword() &&
        validateConfirmPassword()
    ) {
        alert("Registration successful!");
    }
});

function validateUsername() {
    let usernameValue = username.value.trim();

    if (usernameValue === "") {
        showError(username, "usernameError", "Username is required");
        return false;
    } else {
        showSuccess(username, "usernameError");
        return true;
    }
}

function validateEmailInput() {
    let emailValue = email.value.trim();

    if (emailValue === "") {
        showError(email, "emailError", "Email is required");
        return false;
    } else if (!checkEmail(emailValue)) {
        showError(email, "emailError", "Email is not valid");
        return false;
    } else {
        showSuccess(email, "emailError");
        return true;
    }
}

function validatePassword() {
    let passwordValue = password.value.trim();

    if (passwordValue === "") {
        showError(password, "passwordError", "Password is required");
        return false;
    } else if (passwordValue.length < 6) {
        showError(password, "passwordError", "Password must be at least 6 characters");
        return false;
    } else {
        showSuccess(password, "passwordError");
        return true;
    }
}

function validateConfirmPassword() {
    let passwordValue = password.value.trim();
    let confirmPasswordValue = confirmPassword.value.trim();

    if (confirmPasswordValue === "") {
        showError(confirmPassword, "confirmPasswordError", "Please confirm your password");
        return false;
    } else if (confirmPasswordValue !== passwordValue) {
        showError(confirmPassword, "confirmPasswordError", "Password does not match");
        return false;
    } else {
        showSuccess(confirmPassword, "confirmPasswordError");
        return true;
    }
}

function showError(input, errorId, message) {
    input.className = "error";
    document.getElementById(errorId).innerHTML = message;
}

function showSuccess(input, errorId) {
    input.className = "success";
    document.getElementById(errorId).innerHTML = "";
}

function checkEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}