// ================= SIGNUP PAGE LOGIC =================
// Handles:
// 1. Form validation
// 2. Email validation
// 3. Password confirmation
// 4. Sending data to backend (Express API)

document.addEventListener("DOMContentLoaded", function () {

    // ================= DOM ELEMENTS =================

    const signupForm = document.getElementById("signupForm");
    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("emailError");
    // const location = document.getElementById("location").value;

    // ================= EMAIL VALIDATION FUNCTION =================
    // Only allows Gmail addresses (can be modified later)
    function isValidEmail(email) {
        return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
    }

    // ================= LIVE EMAIL VALIDATION =================
    // Removes error styling while user types correct email
    emailInput.addEventListener("input", function () {
        if (isValidEmail(emailInput.value.trim())) {
            emailError.style.display = "none";
            emailInput.classList.remove("input-error");
        }
    });

    // ================= FORM SUBMIT HANDLER =================
    signupForm.addEventListener("submit", function (e) {

        e.preventDefault(); // Prevent page reload

        // Collect and trim user inputs
        const fullName = document.getElementById("fullName").value.trim();
        const email = emailInput.value.trim();
        const username = document.getElementById("username").value.trim();
        const location = document.getElementById("location").value;
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        // ================= BASIC VALIDATION =================

        // Check required fields
        if (!fullName || !email || !username || !password || !confirmPassword || !location) {
            alert("Please fill all the details");
            return;
        }

        // Validate email format
        if (!isValidEmail(email)) {
            emailError.style.display = "block";
            emailInput.classList.add("input-error");
            return;
        }

        // Check password confirmation
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // ================= SEND DATA TO BACKEND =================
        // Creates a new user via Express API

        axios.post("http://localhost:8000/users", {
            fullName,
            email,
            username,
            location,
            password,       // ⚠️ Currently plain text (should hash later)
            role: "user",   // Default role
            status: "active"
        })
            .then(response => {

                // Extract message from backend response
                const { message } = response.data;

                alert(message);

                // Redirect to login page after successful signup
                window.location.href = "login.html";
            })
            .catch(error => {
console.log("signup error:", error.response?.data);
                // Show backend error if exists
                alert(
                    error.response?.data?.message ||
                    "Signup failed"
                );
            });

    });

});
