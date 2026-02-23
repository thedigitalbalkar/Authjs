// // global.js
// document.addEventListener("DOMContentLoaded", function () {

//     const signupBtn = document.getElementById("signup");
//     const loginBtn = document.getElementById("login");
//     const accountBtn = document.getElementById("accountBtn");
//     const joinLink = document.getElementById("joinLink");
//     const usersBtn = document.getElementById("UsersBtn"); // admin link
//     const welcomeText = document.getElementById("welcome");

//     const token = localStorage.getItem("token");

//     if (token) {
//         const payload = JSON.parse(atob(token.split(".")[1]));

//         signupBtn && (signupBtn.style.display = "none");
//         loginBtn && (loginBtn.style.display = "none");
//         joinLink && (joinLink.style.display = "none");

//         accountBtn && (accountBtn.style.display = "list-item");

//         if (usersBtn) {
//             usersBtn.style.display =
//                 payload.role === "admin" ? "list-item" : "none";
//         }

//     } else {
//         signupBtn && (signupBtn.style.display = "inline-block");
//         loginBtn && (loginBtn.style.display = "inline-block");
//         accountBtn && (accountBtn.style.display = "none");
//         usersBtn && (usersBtn.style.display = "none");
//     }


//     const welcomeShown = sessionStorage.getItem("welcomeShown");
//     if (token) {

//         const payload = JSON.parse(atob(token.split(".")[1]));

//         signupBtn && (signupBtn.style.display = "none");
//         loginBtn && (loginBtn.style.display = "none");
//         joinLink && (joinLink.style.display = "none");

//         accountBtn && (accountBtn.style.display = "list-item");

//         if (usersBtn) {
//             usersBtn.style.display =
//                 loggedInUser.role === "admin" ? "list-item" : "none";
//         }

//         if (welcomeText && !welcomeShown) {
//             welcomeText.textContent = `Welcome, ${loggedInUser.fullName}! 👋`;
//             sessionStorage.setItem("welcomeShown", "true");

//             setTimeout(() => {
//                 welcomeText.style.opacity = "0";
//             }, 4000);
//         }

//         // 🔐 ADMIN BUTTON FIX
//         if (usersBtn) {
//             if (payload.role === "admin") {
//                 usersBtn.style.display = "list-item";
//             } else {
//                 usersBtn.style.display = "none";
//             }
//         }

//     } else {

//         signupBtn && (signupBtn.style.display = "inline-block");
//         loginBtn && (loginBtn.style.display = "inline-block");
//         joinLink && (joinLink.style.display = "inline-block");

//         accountBtn && (accountBtn.style.display = "none");
//         usersBtn && (usersBtn.style.display = "none");

//         welcomeText && (welcomeText.textContent = "");
//     }
// });

// // LOGOUT
// document.addEventListener("DOMContentLoaded", function () {
//     const logoutBtn = document.getElementById("logoutBtn");

//     if (logoutBtn) {
//         logoutBtn.addEventListener("click", function (e) {
//             e.preventDefault();

//             localStorage.removeItem("loggedInUser");
//             sessionStorage.removeItem("welcomeShown");

//             window.location.href = "index.html";
//         });
//     }
// });


// ================= GLOBAL NAVBAR + SESSION CONTROL =================
// Responsibilities:
// 1. Control navbar visibility based on JWT
// 2. Show admin link only for admins
// 3. Show welcome message once per session
// 4. Handle logout

document.addEventListener("DOMContentLoaded", function () {

    // ================= DOM ELEMENTS =================

    const signupBtn = document.getElementById("signup");
    const loginBtn = document.getElementById("login");
    const accountBtn = document.getElementById("accountBtn");
    const joinLink = document.getElementById("joinLink");
    const usersBtn = document.getElementById("UsersBtn"); // Admin link
    const welcomeText = document.getElementById("welcome");

    const token = localStorage.getItem("token");
    const welcomeShown = sessionStorage.getItem("welcomeShown");

    // ================= AUTH STATE CHECK =================

    if (token) {

        // Decode JWT payload (base64 decode)
        const payload = JSON.parse(atob(token.split(".")[1]));

        // Hide guest buttons
        signupBtn && (signupBtn.style.display = "none");
        loginBtn && (loginBtn.style.display = "none");
        joinLink && (joinLink.style.display = "none");

        // Show account button
        accountBtn && (accountBtn.style.display = "list-item");

        // ================= ADMIN ACCESS CONTROL =================
        if (usersBtn) {
            usersBtn.style.display =
                payload.role === "admin" ? "list-item" : "none";
        }

        // ================= WELCOME MESSAGE =================
        if (welcomeText && !welcomeShown) {
            welcomeText.textContent = `Welcome, ${payload.username}! 👋`;
            sessionStorage.setItem("welcomeShown", "true");

            setTimeout(() => {
                welcomeText.style.opacity = "0";
            }, 4000);
        }

    } else {

        // Guest state
        signupBtn && (signupBtn.style.display = "inline-block");
        loginBtn && (loginBtn.style.display = "inline-block");
        joinLink && (joinLink.style.display = "inline-block");

        accountBtn && (accountBtn.style.display = "none");
        usersBtn && (usersBtn.style.display = "none");

        welcomeText && (welcomeText.textContent = "");
    }
});


// ================= LOGOUT =================

document.addEventListener("DOMContentLoaded", function () {

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (e) {
            e.preventDefault();

            // Remove JWT token
            localStorage.removeItem("token");

            // Clear welcome session flag
            sessionStorage.removeItem("welcomeShown");

            // Redirect to home
            window.location.href = "index.html";
        });
    }
});
