// filepath: /Guia-Profissional-de-Desenvolvimento-Web/Guia-Profissional-de-Desenvolvimento-Web/src/scripts/app.js

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load theme from localStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(currentTheme);

    // Theme toggle functionality
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        const newTheme = body.classList.contains('dark') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
    });

    // Function to filter cards by category
    function filterCards(category) {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Progress-saving checklist functionality
    const checklistItems = document.querySelectorAll('.checklist-item');
    checklistItems.forEach(item => {
        item.addEventListener('change', () => {
            const progress = Array.from(checklistItems).filter(i => i.checked).length;
            localStorage.setItem('checklistProgress', progress);
        });
    });

    // Real-time text search functionality
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? 'block' : 'none';
        });
    });

    // CSV export functionality
    document.getElementById('export-csv').addEventListener('click', () => {
        const cards = document.querySelectorAll('.card:visible');
        let csvContent = "data:text/csv;charset=utf-8,";
        cards.forEach(card => {
            const title = card.querySelector('.card-title').textContent;
            const description = card.querySelector('.card-description').textContent;
            csvContent += `${title},${description}\n`;
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', 'filtered_cards.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});