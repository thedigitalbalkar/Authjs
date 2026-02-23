// ================= LOGIN PAGE LOGIC =================
// Handles:
// 1. User authentication
// 2. Sending credentials to backend
// 3. Storing JWT token
// 4. Redirecting after successful login

document.addEventListener("DOMContentLoaded", function () {

    // ================= DOM ELEMENTS =================

    const loginBtn = document.getElementById("signinBtn");

    // ================= LOGIN BUTTON HANDLER =================

    loginBtn.addEventListener("click", function (e) {

        e.preventDefault(); // Prevent default form submission

        // Collect user input
        const inputValue = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // ================= BASIC VALIDATION =================

        if (!inputValue || !password) {
            alert("Please enter username/email and password");
            return;
        }

        // ================= SEND LOGIN REQUEST =================
        // Calls backend /login route

        axios.post("http://localhost:8000/login", {
            inputValue,
            password
        })
            .then(res => {

                // Ensure token exists in response
                if (!res.data.token) {
                    alert("Login failed");
                    return;
                }

                // ================= STORE JWT TOKEN =================
                // Token will be used for:
                // - Protected routes
                // - Admin access
                // - Navbar control
                localStorage.setItem("token", res.data.token);

                // Redirect to home page
                window.location.href = "index.html";
            })
            .catch(err => {

                // Show backend error message if available
                console.error(err.response?.data || err.message);

                alert(
                    err.response?.data?.message ||
                    "Login failed"
                );
            });

    });

});
