document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    // Static username and password
    if (username === "admin" && password === "123") {
        document.cookie = "username=" + username + "; path=/";
        document.cookie = "loginStatus=true; path=/";

        message.style.color = "green";
        message.innerHTML = "Login successful!";

        window.location.href = "protected.html";
    } else {
        message.style.color = "red";
        message.innerHTML = "Wrong username or password!";
    }
});