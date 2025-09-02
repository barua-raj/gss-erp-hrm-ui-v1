
document.addEventListener('DOMContentLoaded', () => {
    // Organogram functionality
    const positions = [
        { title: "CEO", count: 1 },
        { title: "Director of Education (DE)", count: 3 },
        { title: "Central Coordinator (CC)", count: 5 },
        { title: "Regional Coordinator (RC)", count: 10 },
        { title: "Area Coordinator (AC)", count: 25 },
        { title: "Field Supervisor (FS)", count: 50 },
        { title: "Teacher", count: 200 },
        { title: "Students", count: 1000 },
    ];

    const organogramCards = document.getElementById("organogramCards");
    positions.forEach(position => {
        const card = document.createElement("div");
        card.className = "col-md-3";
        card.innerHTML = `
            <div class="card h-100 text-center border-primary">
                <div class="card-body">
                    <h5 class="card-title">${position.title}</h5>
                    <p class="card-text">${position.count} Employees</p>
                    <button class="btn btn-primary" onclick="viewDetails('${position.title}')">View Details</button>
                </div>
            </div>
        `;
        organogramCards.appendChild(card);
    });
});

function viewDetails(position) {
    alert(`Viewing details for: ${position}`);
}

// Chatbox logic remains
    const chatIcon = document.getElementById('chatIcon');
    const chatbox = document.getElementById('chatbox');

    chatIcon.addEventListener('click', () => {
        if (chatbox.style.display === 'none' || chatbox.style.display === '') {
            chatbox.style.display = 'block'; // Show chatbox
        } else {
            chatbox.style.display = 'none'; // Hide chatbox
        }
    });
});