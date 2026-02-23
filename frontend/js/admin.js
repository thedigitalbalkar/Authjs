// ================= ADMIN PANEL SCRIPT =================
// Responsibilities:
// 1. Protect admin route (JWT check)
// 2. Fetch users from backend
// 3. Render users
// 4. Toggle status
// 5. Open edit modal
// 6. Add new users
// 7. Show toast notifications

const API = "http://localhost:8000/users";
let users = [];

/* ================= AUTH CONFIG ================= */
// Adds JWT token to axios requests

function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
}

/* ================= TOAST FUNCTION ================= */

function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

document.addEventListener("DOMContentLoaded", function () {

    /* ================= AUTH PROTECTION ================= */

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const payload = JSON.parse(atob(token.split(".")[1]));

    if (payload.role !== "admin") {
        window.location.href = "index.html";
        return;
    }

    /* ================= DOM ELEMENTS ================= */

    const tableBody = document.getElementById("adminUsersTable");
    const searchInput = document.getElementById("userSearch");

    // Edit Modal
    const editModal = document.getElementById("editUserModal");
    const editIndexInput = document.getElementById("editUserIndex");
    const editFullName = document.getElementById("editFullName");
    const editEmail = document.getElementById("editEmail");
    const editStatus = document.getElementById("editStatus");
    const saveBtn = document.getElementById("saveUserBtn");
    const closeBtn = document.getElementById("closeModalBtn");

    // 🔒 Prevent editing fullName
if (editFullName) {
    editFullName.addEventListener("click", function (e) {
        e.stopPropagation(); // prevent row click re-trigger
        showToast("Full name cannot be edited", "warning");
    });
}

// 🔒 Prevent editing email
if (editEmail) {
    editEmail.addEventListener("click", function (e) {
        e.stopPropagation();
        showToast("Email cannot be edited", "warning");
    });
}


    // Add User Modal
    const addUserBtn = document.getElementById("addUserBtn");
    const addModal = document.getElementById("addUserModal");
    const closeAddUserModal = document.getElementById("closeAddUserModal");
    const createUserBtn = document.getElementById("createUserBtn");

    const newFullName = document.getElementById("newFullName");
    const newUsername = document.getElementById("newUsername");
    const freshEmail = document.getElementById("newEmail");
    const newPassword = document.getElementById("newPassword");
    const newStatus = document.getElementById("newStatus");

    /* ================= FETCH USERS ================= */

    function fetchUsers() {
        axios.get(API, getAuthConfig())
            .then(res => {

                console.log("USERS RESPONSE:", res.data);
                users = res.data.data;
                console.log("USERS ARRAY:", users);

                renderUsers(searchInput?.value || "");
            })
            .catch(err => {
                console.log("FETCH USERS ERROR:", err.response?.data);
                showToast("Unauthorized access", "warning");
            });
    }

    /* ================= RENDER USERS ================= */

    function renderUsers(filterText = "") {
        tableBody.innerHTML = "";

        users.forEach((user, index) => {

            if (user.role === "admin") return;

            const search = filterText.toLowerCase();
            if (
                !user.fullName.toLowerCase().includes(search) &&
                !user.username.toLowerCase().includes(search)
            ) return;


            const row = document.createElement("div");
            row.className = "table-row";
            row.dataset.id = user._id;

            row.innerHTML = `
                <span>${user.fullName}</span>
                <span>${user.username}</span>
                <span>${user.location}</span>
                <span>${user.email}</span>
                <span class="status ${user.status}">${user.status}</span>
                <span class="actions">
                    <button type="button" class="toggle" data-id="${user._id}">
                        ${user.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                </span>
            `;

            tableBody.appendChild(row);
        });
        console.log("Rendering:", users);

    }

    fetchUsers();

    /* ================= SEARCH ================= */

    searchInput?.addEventListener("input", e => {
        renderUsers(e.target.value);
    });

    /* ================= TABLE CLICK (TOGGLE + EDIT) ================= */

    tableBody.addEventListener("click", function (e) {

        // ===== TOGGLE STATUS =====
        if (e.target.classList.contains("toggle")) {

            e.stopPropagation();

            const id = e.target.dataset.id;
            const user = users.find(u => u._id === id);
            const newStatus = user.status === "active" ? "inactive" : "active";

            axios.put(
                `${API}/${id}`,
                { status: newStatus },
                getAuthConfig()
            )
                .then(res => {
                    const updatedUser = res.data.data;

                    const index = users.findIndex(u => u._id === id);
                    if (index !== -1) {
                        users[index] = updatedUser;
                    }
                    renderUsers();
                    showToast("Status updated", "success");
                });

            return;
        }

        // ===== OPEN EDIT MODAL =====
        const row = e.target.closest(".table-row");
        if (!row) return;

        const id = row.dataset.id;
        const user = users.find(u => u._id === id);

        editIndexInput.value = id;

        editFullName.value = user.fullName;
        editEmail.value = user.email;
        editStatus.value = user.status;

        editFullName.readOnly = true;
        editEmail.readOnly = true;

        editModal.classList.remove("hidden");
    });

    /* ================= EDIT MODAL BUTTONS ================= */

    closeBtn.onclick = () => {
        editModal.classList.add("hidden");
    };

    saveBtn.onclick = () => {
        const id = editIndexInput.value;

        axios.put(
            `${API}/${id}`,
            { status: editStatus.value },
            getAuthConfig()
        )
            .then(res => {
                users[id] = res.data.data;
                renderUsers();
                editModal.classList.add("hidden");
                showToast("User updated", "success");
            });
    };

    /* ================= ADD USER ================= */

    addUserBtn?.addEventListener("click", () => {
        addModal.classList.remove("hidden");
    });

    closeAddUserModal?.addEventListener("click", () => {
        addModal.classList.add("hidden");
    });

    createUserBtn?.addEventListener("click", () => {

        if (!newFullName.value || !newUsername.value || !freshEmail.value || !newPassword.value) {
            alert("All fields required");
            return;
        }

        const newUserData = {
            fullName: newFullName.value.trim(),
            username: newUsername.value.trim(),
            email: freshEmail.value.trim(),
            password: newPassword.value,
            role: "user",
            status: newStatus.value
        };

        axios.post(API, newUserData, getAuthConfig())
            .then(res => {
                users.push(res.data.data);
                renderUsers();
                addModal.classList.add("hidden");
                showToast("User created", "success");
            })
            .catch(err => {
                console.log(err.response);
                showToast("User creation failed", "warning");
            });

        // Reset form
        newFullName.value = "";
        newUsername.value = "";
        freshEmail.value = "";
        newPassword.value = "";
        newStatus.value = "active";
    });

});
