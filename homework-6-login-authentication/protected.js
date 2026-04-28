function getCookie(cookieName) {
    let cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();

        if (cookie.indexOf(cookieName + "=") === 0) {
            return cookie.substring(cookieName.length + 1);
        }
    }

    return "";
}

let loginStatus = getCookie("loginStatus");
let username = getCookie("username");

if (loginStatus !== "true") {
    window.location.href = "Login.html";
} else {
    document.getElementById("welcomeText").innerHTML = "Welcome, " + username + "!";
}

function logout() {
    document.cookie = "username=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    document.cookie = "loginStatus=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

    window.location.href = "Login.html";
}

function checkCookies() {
    let result = document.getElementById("cookieResult");

    result.innerHTML =
        "Username Cookie: " + getCookie("username") + "<br>" +
        "Login Status Cookie: " + getCookie("loginStatus");
}