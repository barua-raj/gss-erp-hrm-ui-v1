
// Initialize Chart.js charts after DOM loads
document.addEventListener("DOMContentLoaded", function () {
  // Employee Distribution (Pie Chart)
  new Chart(document.getElementById("employeeDistributionChart"), {
    type: "pie",
    data: {
      labels: ["Dhaka", "Chattogram", "Khulna", "Rajshahi", "Barisal"],
      datasets: [{
        data: [120, 90, 70, 50, 30],
        backgroundColor: ["#0d6efd", "#198754", "#ffc107", "#dc3545", "#6c757d"]
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Region-wise Employee Distribution" }
      }
    }
  });

  // Leave Summary (Stacked Bar Chart)
  new Chart(document.getElementById("leaveSummaryChart"), {
    type: "bar",
    data: {
      labels: ["January", "February", "March", "April"],
      datasets: [
        {
          label: "Approved",
          data: [30, 45, 38, 50],
          backgroundColor: "#198754"
        },
        {
          label: "Pending",
          data: [5, 10, 8, 6],
          backgroundColor: "#ffc107"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: { display: true, text: "Leave Summary by Month" }
      },
      scales: {
        x: { stacked: true },
        y: { stacked: true }
      }
    }
  });

  // Payroll Insights (Line Chart)
  new Chart(document.getElementById("payrollChart"), {
    type: "line",
    data: {
      labels: ["January", "February", "March", "April"],
      datasets: [
        {
          label: "Processed",
          data: [90, 100, 95, 110],
          fill: false,
          borderColor: "#0d6efd",
          tension: 0.3
        },
        {
          label: "Pending",
          data: [5, 3, 8, 2],
          fill: false,
          borderColor: "#dc3545",
          tension: 0.3
        }
      ]
    },
    options: {
      plugins: {
        title: { display: true, text: "Payroll Insights" }
      },
      responsive: true
    }
  });
});
