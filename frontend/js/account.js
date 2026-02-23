// ================= ACCOUNT PAGE SCRIPT =================
// Responsibilities:
// 1. Protect account page (JWT required)
// 2. Decode token
// 3. Control navbar visibility
// 4. Display user details
// 5. Handle logout

document.addEventListener("DOMContentLoaded", function () {

    /* ================= AUTH CHECK ================= */

    const token = localStorage.getItem("token");

    // If no token → redirect to login
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    // Decode JWT payload
    let payload;
    try {
        payload = JSON.parse(atob(token.split(".")[1]));
    } catch (error) {
        // If token corrupted → force logout
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return;
    }

    /* ================= NAVBAR CONTROL ================= */

    const signupBtn = document.getElementById("signup");
    const loginBtn = document.getElementById("login");
    const accountBtn = document.getElementById("accountBtn");
    const usersBtn = document.getElementById("UsersBtn");
    const joinLink = document.getElementById("joinLink");

    // Hide guest buttons
    signupBtn && (signupBtn.style.display = "none");
    loginBtn && (loginBtn.style.display = "none");
    joinLink && (joinLink.style.display = "none");

    // Show account button
    accountBtn && (accountBtn.style.display = "list-item");

    // Show admin link only if role = admin
    if (usersBtn) {
        usersBtn.style.display =
            payload.role === "admin" ? "list-item" : "none";
    }

    /* ================= DISPLAY USER INFO ================= */

    // These fields must exist in HTML
    const nameField = document.getElementById("userName");
    const usernameField = document.getElementById("userUsername");
    const emailField = document.getElementById("userEmail");

    if (nameField) {
        nameField.textContent = payload.fullName || payload.username;
    }

    if (usernameField) {
        usernameField.textContent = payload.username;
    }

    if (emailField) {
        emailField.textContent = payload.email || "Not available";
    }

    /* ================= LOGOUT ================= */

    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn?.addEventListener("click", function () {

        // Remove JWT
        localStorage.removeItem("token");

        // Redirect to home
        window.location.href = "index.html";
    });

});
