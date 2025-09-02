document.addEventListener('DOMContentLoaded', () => {
    // Initialize Chart.js Bar Chart for Action Plan Summary
    const ctx = document.getElementById('actionPlanChart').getContext('2d');
    const actionPlanChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Task 1', 'Task 2', 'Task 3'],
            datasets: [
                {
                    label: 'Completed',
                    data: [12, 19, 3],
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                },
                {
                    label: 'To be Completed',
                    data: [5, 10, 8],
                    backgroundColor: 'rgba(255, 99, 132, 0.5)',
                },
            ],
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                },
            },
        },
    });



    const calendarTable = document.getElementById('calendar-table');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');

    // Example Bangladeshi Holidays
    const holidays = [
        '2024-01-01', // New Year
        '2024-03-17', // Sheikh Mujibur Rahman’s Birthday
        '2024-04-14', // Bengali New Year
        '2024-12-16'  // Victory Day
    ];

    const weekends = [5, 6]; // Friday (5) and Saturday (6)

    let currentDate = new Date();

    function generateCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        calendarMonthYear.textContent = `${date.toLocaleString('en-US', { month: 'long' })} ${year}`;

        // Clear existing table content
        calendarTable.innerHTML = '';

        // Table header
        const headerRow = document.createElement('tr');
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
            const th = document.createElement('th');
            th.textContent = day;
            headerRow.appendChild(th);
        });
        calendarTable.appendChild(headerRow);

        // Dates
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let row = document.createElement('tr');

        // Empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            row.appendChild(document.createElement('td'));
        }

        // Populate days
        for (let day = 1; day <= daysInMonth; day++) {
            const cell = document.createElement('td');
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            cell.textContent = day;

            // Highlight weekends
            const dayOfWeek = new Date(year, month, day).getDay();
            if (weekends.includes(dayOfWeek)) {
                cell.classList.add('weekend');
            }

            // Highlight holidays
            if (holidays.includes(dateStr)) {
                cell.classList.add('holiday');
            }

            row.appendChild(cell);

            // Start a new row after Saturday
            if (dayOfWeek === 6) {
                calendarTable.appendChild(row);
                row = document.createElement('tr');
            }
        }

        // Append the last row if it has cells
        if (row.childNodes.length > 0) {
            calendarTable.appendChild(row);
        }
    }

    // Event listeners for navigation
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        generateCalendar(currentDate);
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        generateCalendar(currentDate);
    });

    // Generate initial calendar
    generateCalendar(currentDate);

    
    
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
});
