// ================= ADMIN PANEL SCRIPT =================
// Responsibilities:
// 1. Protect admin route (JWT check)
// 2. Fetch users with pagination
// 3. Render users + pagination controls
// 4. Toggle status
// 5. Add new users
// 6. Fetch location report
// 7. Download CSV

// Google Charts loader state used by reports tab.
let chartsReady = false;
if (window.google?.charts) {
    google.charts.load("current", { packages: ["corechart"] });
    google.charts.setOnLoadCallback(() => { chartsReady = true; });
}


const USERS_API = "http://localhost:8000/users";
const REPORTS_API = "http://localhost:8000/reports";

const PAGE_SIZE = 10;
let users = [];
let currentPage = 1;
let totalPages = 1;

// Builds Authorization header from local JWT.
function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
}

// Displays lightweight status notifications in admin panel.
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

    const tableBody = document.getElementById("adminUsersTable");
    const searchInput = document.getElementById("userSearch");
    const pagination = document.getElementById("usersPagination");

    const totalUsersEl = document.getElementById("totalUsers");
    const totalStatesEl = document.getElementById("totalStates");
    const locationReportEl = document.getElementById("locationReport");
    const downloadCSVBtn = document.getElementById("downloadCSV");

    const editModal = document.getElementById("editUserModal");
    const editIndexInput = document.getElementById("editUserIndex");
    const editFullName = document.getElementById("editFullName");
    const editEmail = document.getElementById("editEmail");
    const editStatus = document.getElementById("editStatus");
    const saveBtn = document.getElementById("saveUserBtn");
    const closeBtn = document.getElementById("closeModalBtn");

    if (editFullName) {
        editFullName.addEventListener("click", function (e) {
            e.stopPropagation();
            showToast("Full name cannot be edited", "warning");
        });
    }

    if (editEmail) {
        editEmail.addEventListener("click", function (e) {
            e.stopPropagation();
            showToast("Email cannot be edited", "warning");
        });
    }

    const addUserBtn = document.getElementById("addUserBtn");
    const addModal = document.getElementById("addUserModal");
    const closeAddUserModal = document.getElementById("closeAddUserModal");
    const createUserBtn = document.getElementById("createUserBtn");

    const newFullName = document.getElementById("newFullName");
    const newUsername = document.getElementById("newUsername");
    const locationSelect = document.getElementById("newLocation");
    const freshEmail = document.getElementById("newEmail");
    const newPassword = document.getElementById("newPassword");
    const newStatus = document.getElementById("newStatus");

    // Loads paginated users for dashboard table.
    function fetchUsers(page = 1) {
        currentPage = page;

        axios.get(`${USERS_API}?page=${page}&limit=${PAGE_SIZE}`, getAuthConfig())
            .then(res => {
                users = res.data.data || [];
                totalPages = res.data.totalPages || 1;
                currentPage = res.data.currentPage || page;

                renderUsers(searchInput?.value || "");
                renderPagination();
            })
            .catch(err => {
                console.log("FETCH USERS ERROR:", err.response?.data);
                showToast("Unable to fetch users", "warning");
            });
    }

    function renderUsers(filterText = "") {
        tableBody.innerHTML = "";

        const search = filterText.toLowerCase();

        users.forEach((user) => {
            if (user.role === "admin") return;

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
                <span>${user.location || "Unknown"}</span>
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
    }

    function renderPagination() {
        if (!pagination) return;
        pagination.innerHTML = "";

        if (totalPages <= 1) return;

        const prevBtn = document.createElement("button");
        prevBtn.textContent = "Prev";
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener("click", () => fetchUsers(currentPage - 1));
        pagination.appendChild(prevBtn);

        const info = document.createElement("span");
        info.textContent = `Page ${currentPage} of ${totalPages}`;
        info.className = "page-info";
        pagination.appendChild(info);

        const nextBtn = document.createElement("button");
        nextBtn.textContent = "Next";
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener("click", () => fetchUsers(currentPage + 1));
        pagination.appendChild(nextBtn);
    }

    // Loads location summary used in reports table and chart.
    function fetchReport() {
        axios.get(`${REPORTS_API}/locations`, getAuthConfig())
            .then(res => {
                const reportRows = res.data.data || [];

                totalUsersEl.textContent = res.data.totalUsers || 0;
                totalStatesEl.textContent = reportRows.length;

                locationReportEl.innerHTML = `
                    <div class="report-head">
                        <span>State</span>
                        <span>Users</span>
                    </div>
                `;

                reportRows.forEach(item => {
                    const row = document.createElement("div");
                    row.className = "report-row";
                    row.innerHTML = `
                        <span>${item._id || "Unknown"}</span>
                        <span>${item.count}</span>
                    `;
                    locationReportEl.appendChild(row);
                });
                drawLocationChart(reportRows);

            })
            .catch(err => {
                console.log("REPORT ERROR:", err.response?.data);
                showToast("Failed to load reports", "warning");
            });
    }

    downloadCSVBtn?.addEventListener("click", async () => {
        try {
            const response = await axios.get(`${REPORTS_API}/export`, {
                ...getAuthConfig(),
                responseType: "blob"
            });

            const blob = new Blob([response.data], { type: "text/csv;charset=utf-8;" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "users_report.csv";
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.log("CSV DOWNLOAD ERROR:", err.response?.data || err.message);
            showToast("CSV download failed", "warning");
        }
    });

    searchInput?.addEventListener("input", e => {
        renderUsers(e.target.value);
    });

    tableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("toggle")) {
            e.stopPropagation();

            const id = e.target.dataset.id;
            const user = users.find(u => u._id === id);
            if (!user) return;

            const updatedStatus = user.status === "active" ? "inactive" : "active";

            axios.put(
                `${USERS_API}/${id}`,
                { status: updatedStatus },
                getAuthConfig()
            )
                .then(() => {
                    fetchUsers(currentPage);
                    showToast("Status updated", "success");
                });

            return;
        }

        const row = e.target.closest(".table-row");
        if (!row) return;

        const id = row.dataset.id;
        const user = users.find(u => u._id === id);
        if (!user) return;

        editIndexInput.value = id;
        editFullName.value = user.fullName;
        editEmail.value = user.email;
        editStatus.value = user.status;

        editFullName.readOnly = true;
        editEmail.readOnly = true;

        editModal.classList.remove("hidden");
    });

    closeBtn.onclick = () => {
        editModal.classList.add("hidden");
    };

    saveBtn.onclick = () => {
        const id = editIndexInput.value;

        axios.put(
            `${USERS_API}/${id}`,
            { status: editStatus.value },
            getAuthConfig()
        )
            .then(() => {
                fetchUsers(currentPage);
                editModal.classList.add("hidden");
                showToast("User updated", "success");
            });
    };

    addUserBtn?.addEventListener("click", () => {
        addModal.classList.remove("hidden");
    });

    closeAddUserModal?.addEventListener("click", () => {
        addModal.classList.add("hidden");
    });

    createUserBtn?.addEventListener("click", () => {
        if (!newFullName.value || !newUsername.value || !freshEmail.value || !newPassword.value || !locationSelect.value) {
            alert("All fields required");
            return;
        }

        const newUserData = {
            fullName: newFullName.value.trim(),
            username: newUsername.value.trim(),
            location: locationSelect.value,
            email: freshEmail.value.trim(),
            password: newPassword.value,
            role: "user",
            status: newStatus.value
        };

        axios.post(USERS_API, newUserData, getAuthConfig())
            .then(() => {
                fetchUsers(1);
                addModal.classList.add("hidden");
                showToast("User created", "success");
            })
            .catch(err => {
                console.log(err.response);
                showToast("User creation failed", "warning");
            });

        newFullName.value = "";
        newUsername.value = "";
        freshEmail.value = "";
        locationSelect.value = "";
        newPassword.value = "";
        newStatus.value = "active";
    });

    fetchUsers(1);

    // Sidebar tab switching between Users and Reports. 
    const sidebarItems = document.querySelectorAll(".sidebar-item");
    const tabContents = document.querySelectorAll(".tab-content");

    sidebarItems.forEach(item => {
        item.addEventListener("click", () => {
            sidebarItems.forEach(i => i.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            item.classList.add("active");

            const sectionName = item.dataset.section;
            const target = document.getElementById(sectionName + "Tab");
            if (!target) return;
            target.classList.add("active");

            if (sectionName === "reports") fetchReport();

        });
    });

    // Draws location bar chart from aggregated report rows.
    function drawLocationChart(reportRows = []) {
        if (!chartsReady || !window.google.visualization) return;
        const chartEl = document.getElementById("locationChart");
        if (!chartEl) return;

        const data = new google.visualization.DataTable();
        data.addColumn("string", "State");
        data.addColumn("number", "Users");
        data.addRows(reportRows.map(r => [r._id || "Unknown", Number(r.count) || 0]));

        const options = {
            // title: "Users by Location",
            titleTextStyle: { color: "#1f2937", fontSize: 16, bold: true },
            backgroundColor: "transparent",
            colors: ["#2563eb"],
            legend: { position: "none" },

            chartArea: { left: 70, top: 50, width: "75%", height: "70%" },
            hAxis: {
                title: "Users",
                minValue: 0,
                textStyle: { color: "#374151", fontSize: 12 },
                gridlines: { color: "#e5e7eb" }
            },
            //   vAxis: {
            //     title: "State",
            //     textStyle: { color: "#374151", fontSize: 12 }
            //   },

            bar: { groupWidth: "55%" },
            animation: { startup: true, duration: 700, easing: "out" }
        };


        new google.visualization.BarChart(chartEl).draw(data, options);
    }

});



