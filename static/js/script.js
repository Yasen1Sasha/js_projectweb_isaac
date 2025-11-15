// Add smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// Modal functionality
const modal = document.getElementById('infoModal');
const closeButton = document.querySelector('.close-button');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalDescription = document.getElementById('modalDescription');
const modalStats = document.getElementById('modalStats');

function openModal(title, imageSrc, description, stats) {
    modalTitle.textContent = title;
    // Handle missing image gracefully
    modalImage.src = imageSrc || 'https://via.placeholder.com/160?text=No+Image';
    modalImage.alt = title || 'Image';
    modalDescription.innerHTML = (description || '').replace(/\n/g, '<br>');
    if (stats) {
        // split comma-separated stats into a list
        const parts = stats.split(',').map(s => s.trim()).filter(Boolean);
        modalStats.innerHTML = '<strong>Статистика:</strong>' + (parts.length ? '<ul>' + parts.map(s => `<li>${s}</li>`).join('') + '</ul>' : '');
    } else {
        modalStats.innerHTML = '';
    }
    modal.style.display = 'block';
}

// Add click events for character cards
const characterCards = document.querySelectorAll('.character-card');
characterCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        const imageSrc = card.querySelector('img').src;
        const description = card.dataset.description;
        const stats = card.dataset.stats;
        openModal(title, imageSrc, description, stats);
    });

    // Hover effect
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});


// Add click events for items
const items = document.querySelectorAll('.item');
items.forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('h3').textContent;
        const imageSrc = item.querySelector('img').src;
        const description = item.dataset.description;
        const stats = item.dataset.stats;
        openModal(title, imageSrc, description, stats);
    });

    // Hover effect
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05)';
        item.style.transition = 'transform 0.3s ease';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1)';
    });
});

// ===== FEATURE 2: Search/Filter functionality =====
const searchBox = document.getElementById('searchBox');
if (searchBox) {
    searchBox.addEventListener('input', filterCards);
}

function filterCards(event) {
    const query = (event.target.value || '').toLowerCase().trim();
    const allCards = document.querySelectorAll('.character-card, .item');
    
    allCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = (card.dataset.description || '').toLowerCase();
        
        const matches = title.includes(query) || description.includes(query);
        card.style.display = matches ? 'block' : 'none';
        card.style.animation = matches ? 'fadeIn 0.3s ease-out' : 'none';
    });
}

// ===== FEATURE 4: Favorites with localStorage =====

        
        
        // Add click handler
        const favBtn = card.querySelector('.favorite-btn');
        favBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click
            toggleFavorite(cardId, card);
        });
    


function toggleFavorite(cardId, cardElement) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.includes(cardId)) {
        favorites = favorites.filter(id => id !== cardId);
        cardElement.classList.remove('favorited');
    } else {
        favorites.push(cardId);
        cardElement.classList.add('favorited');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// ===== FEATURE 5: Load animations =====
// Already handled by CSS @keyframes fadeIn with staggered delays
// Cards automatically animate on page load due to animation property in CSS

// ===== FEATURE 7: Dark/Light theme toggle =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) return;
    
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    applyTheme(savedTheme);
    
    // Listen to toggle button
    themeToggle.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('theme') || 'dark-theme';
        const newTheme = currentTheme === 'dark-theme' ? 'light-theme' : 'dark-theme';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

function applyTheme(theme) {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    
    // Remove both classes
    body.classList.remove('dark-theme', 'light-theme');
    
    // Apply new theme
    body.classList.add(theme);
    
    // Update toggle button icon
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark-theme' ? '☀️' : '🌙';
    }
}

// ===== Initialize all features on page load =====
document.addEventListener('DOMContentLoaded', () => {
    initFavorites();
    initTheme();
});