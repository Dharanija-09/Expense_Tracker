const expenseForm = document.getElementById('expense-form');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const expenseItems = document.getElementById('expense-items');
const totalAmount = document.getElementById('total-amount');
const expenseChart = document.getElementById('expenseChart');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Function to render expenses
function renderExpenses() {
    expenseItems.innerHTML = '';
    let total = 0;
    const categories = {};

    expenses.forEach(expense => {
        total += expense.amount;
        const li = document.createElement('li');
        li.textContent = `${expense.category} - $${expense.amount} on ${expense.date}`;
        expenseItems.appendChild(li);

        // Count expenses by category for chart
        categories[expense.category] = (categories[expense.category] || 0) + expense.amount;
    });

    totalAmount.textContent = total.toFixed(2);
    updateChart(categories);
}

// Function to update chart
function updateChart(categories) {
    const ctx = expenseChart.getContext('2d');
    const labels = Object.keys(categories);
    const data = Object.values(categories);

    if (window.expenseChart) {
        window.expenseChart.destroy();
    }

    window.expenseChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Expenses by Category',
                data: data,
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Event listener for form submission
expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!amount || !category || !date) {
        alert("Please fill in all fields.");
        return;
    }

    // Add expense to the array
    expenses.push({ amount, category, date });
    localStorage.setItem('expenses', JSON.stringify(expenses));

    // Clear input fields
    amountInput.value = '';
    categoryInput.value = '';
    dateInput.value = '';

    // Render expenses
    renderExpenses();
});

// Initial render
renderExpenses();