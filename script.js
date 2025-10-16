document.addEventListener("DOMContentLoaded", () => {

  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf("/") + 1);

  // ----------------------
  // LOGIN PAGE
  // ----------------------
  if (file === "employee_login.html") {
    const form = document.getElementById("loginForm");
    const errorMsg = document.getElementById("error-message");
    const successMsg = document.getElementById("success-message");

    if (localStorage.getItem("employeeLoggedIn") === "true") {
      window.location.href = "employee_dashboard.html";
      return;
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const validEmail = "employee@email.com";

        if (email === validEmail && password !== "") {
          errorMsg?.classList.add("hidden");
          successMsg?.classList.remove("hidden");
          localStorage.setItem("employeeLoggedIn", "true");
          setTimeout(() => window.location.href = "employee_dashboard.html", 500);
        } else {
          successMsg?.classList.add("hidden");
          errorMsg?.classList.remove("hidden");
        }
      });
    }
  }

  // ----------------------
  // DASHBOARD
  // ----------------------
  if (file === "employee_dashboard.html") {
    if (localStorage.getItem("employeeLoggedIn") !== "true") {
      window.location.href = "employee_login.html";
      return;
    }

    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn?.addEventListener("click", () => {
      localStorage.removeItem("employeeLoggedIn");
      window.location.href = "employee_login.html";
    });

    // Initialize Lucide icons
    if (window.lucide) lucide.createIcons();

    // ----------------------
    // Dashboard Charts
    // ----------------------
    if (window.Chart) {
      // Attendance Chart
      const attendanceChart = document.getElementById("attendanceChart");
      if (attendanceChart) {
        new Chart(attendanceChart, {
          type: "bar",
          data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
            datasets: [{
              label: "Hours Worked",
              data: [8, 7.5, 8, 9, 7],
              backgroundColor: "#22c55e",
              borderRadius: 5
            }]
          },
          options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
        });
      }

      // Payroll Chart
      const payrollChart = document.getElementById("payrollChart");
      if (payrollChart) {
        new Chart(payrollChart, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May"],
            datasets: [{
              label: "Payroll",
              data: [25000, 26500, 27000, 26000, 27500],
              borderColor: "#16a34a",
              backgroundColor: "rgba(22,163,74,0.2)",
              fill: true,
              tension: 0.4
            }]
          },
          options: { plugins: { legend: { display: false } } }
        });
      }

      // Performance Chart
      const performanceChart = document.getElementById("performanceChart");
      if (performanceChart) {
        new Chart(performanceChart, {
          type: "bar",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May"],
            datasets: [{
              label: "Performance Rating",
              data: [5, 5, 4, 4, 3],
              backgroundColor: "#fbbf24",
              borderRadius: 5
            }]
          },
          options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 5 } } }
        });
      }
    }
  }

  // ----------------------
  // EMPLOYEE TIME
  // ----------------------
  if (file === "employee_time.html") {
    const newRecordBtn = document.getElementById("newRecordBtn");
    newRecordBtn?.addEventListener("click", () => {
      const date = prompt("Enter Date (MM/DD/YY):");
      const id = prompt("Enter Employee ID:");
      const timeIn = prompt("Enter Time In:");
      const timeOut = prompt("Enter Time Out:");
      const hours = prompt("Enter Total Hours:");
      if (date && id && timeIn && timeOut && hours) {
        const table = document.querySelector("table tbody");
        const row = document.createElement("tr");
        row.classList.add("border-b", "hover:bg-gray-50");
        row.innerHTML = `
          <td class="py-3 px-4">${date}</td>
          <td class="py-3 px-4">${id}</td>
          <td class="py-3 px-4">${timeIn}</td>
          <td class="py-3 px-4">${timeOut}</td>
          <td class="py-3 px-4">${hours}</td>
        `;
        table.appendChild(row);
      }
    });
  }

  // ----------------------
  // ATTENDANCE
  // ----------------------
  if (file === "employee_attendance.html") {
    const exportCSV = document.querySelector(".exportCSV");
    const exportPDF = document.querySelector(".exportPDF");

    exportCSV?.addEventListener("click", () => {
      const table = document.querySelector("table");
      let csv = [];
      table.querySelectorAll("tr").forEach(row => {
        const cols = Array.from(row.querySelectorAll("th, td")).map(td => td.innerText);
        csv.push(cols.join(","));
      });
      const csvBlob = new Blob([csv.join("\n")], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(csvBlob);
      link.download = "attendance_history.csv";
      link.click();
    });

    exportPDF?.addEventListener("click", () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const table = document.querySelector("table");
      const rows = [];
      table.querySelectorAll("tr").forEach(tr => {
        rows.push(Array.from(tr.querySelectorAll("th, td")).map(td => td.innerText));
      });
      doc.autoTable({
        head: [rows[0]],
        body: rows.slice(1),
        startY: 20,
        theme: 'grid',
        headStyles: { fillColor: [34,197,94] }
      });
      doc.text("Attendance History", 14, 15);
      doc.save("attendance_history.pdf");
    });
  }

  // ----------------------
  // PAYROLL
  // ----------------------
  if (file === "employee_payroll.html") {
    // Download Payslip PDF
    const downloadBtns = document.querySelectorAll(".downloadPayslip");
    downloadBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.text("Payslip for Employee", 10, 10);
        doc.text("Gross: PHP 14,000", 10, 20);
        doc.text("Deductions: PHP 1,500", 10, 30);
        doc.text("Net Pay: PHP 12,500", 10, 40);
        doc.text("Date: " + new Date().toLocaleDateString(), 10, 50);
        doc.save("payslip.pdf");
      });
    });

    // Highlight payroll in sidebar
    const sidebarLinks = document.querySelectorAll("aside nav a");
    sidebarLinks.forEach(link => {
      if (link.href.includes("employee_payroll.html")) {
        link.classList.add("bg-green-100", "text-green-600", "font-semibold");
      }
    });
  }

});
