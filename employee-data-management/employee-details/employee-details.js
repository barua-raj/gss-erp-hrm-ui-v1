// Existing code from your file
document.addEventListener('DOMContentLoaded', () => {
    // Placeholder chatbox logic
    const chatIcon = document.getElementById('chatIcon');
    const chatbox = document.getElementById('chatbox');

    chatIcon.addEventListener('click', () => {
        if (chatbox.style.display === 'none' || chatbox.style.display === '') {
            chatbox.style.display = 'block'; // Show chatbox
        } else {
            chatbox.style.display = 'none'; // Hide chatbox
        }
    });

    // Populate table with random employee data
    const tableBody = document.querySelector("tbody");
    if (tableBody) {
        tableBody.innerHTML = generateRandomEmployeeRows(20);
    }
});

// Function to generate random employee data
function generateRandomEmployeeRows(count) {
    const rows = [];
    for (let i = 0; i < count; i++) {
        const employee = {
            id: `${1000 + i}`,
            name: `Employee ${i + 1}`,
            designation: ["Manager", "Analyst", "Developer", "Consultant"][Math.floor(Math.random() * 4)],
            dob: `19${80 + Math.floor(Math.random() * 20)}-${Math.floor(Math.random() * 12 + 1)}-${Math.floor(Math.random() * 28 + 1)}`,
            age: Math.floor(Math.random() * 20 + 30),
            nid: `1234-5678-${1000 + i}`,
            joiningDate: `2020-${Math.floor(Math.random() * 12 + 1)}-${Math.floor(Math.random() * 28 + 1)}`,
            confirmationDate: `2021-${Math.floor(Math.random() * 12 + 1)}-${Math.floor(Math.random() * 28 + 1)}`,
            region: ["North", "South", "East", "West"][Math.floor(Math.random() * 4)],
            programme: ["IT", "HR", "Marketing", "Finance"][Math.floor(Math.random() * 4)],
            department: ["Operations", "Development", "Support", "Training"][Math.floor(Math.random() * 4)],
            status: ["Active", "Inactive"][Math.floor(Math.random() * 2)],
            presentAddress: `Present Address ${i + 1}`,
            permanentAddress: `Permanent Address ${i + 1}`,
            salary: `$${Math.floor(Math.random() * 50000 + 50000)}`,
            resigned: ["No", "Yes"][Math.floor(Math.random() * 2)],
        };
        rows.push(`
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.designation}</td>
                <td>${employee.dob}</td>
                <td>${employee.age}</td>
                <td>${employee.nid}</td>
                <td>${employee.joiningDate}</td>
                <td>${employee.confirmationDate}</td>
                <td>${employee.region}</td>
                <td>${employee.programme}</td>
                <td>${employee.department}</td>
                <td>${employee.status}</td>
                <td>${employee.presentAddress}</td>
                <td>${employee.permanentAddress}</td>
                <td>${employee.salary}</td>
                <td>${employee.resigned}</td>
            </tr>
        `);
    }
    return rows.join("");
}
