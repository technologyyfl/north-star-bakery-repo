// Toggle hide for featured item of the week
document.addEventListener('DOMContentLoaded', () => {
    const featuredTitle = document.getElementById('featured-item');
    const featuredImage = document.getElementById('featured-item-image');

    if (featuredTitle) {
        featuredTitle.addEventListener('click', () => {
            featuredImage.classList.toggle('collapsed');

            if (featuredImage.classList.contains('collapsed')) {
                featuredTitle.textContent = 'Reveal today\'s featured item of the week!';
            } else {
                featuredTitle.textContent = 'Cookies!';
            }
        });
    }
});


// Toggle dark mode
const heading = document.querySelector('h1');
const modeButton = document.getElementById('mode-settings');
const isHome = heading.textContent.trim() === 'Home';
const imagePath = isHome ? './images/' : '../images/';

function getThemedElements() {
    return document.querySelectorAll('.light-mode, .dark-mode');
}

function applyTheme(isDarkActive) {
    document.body.classList.toggle('dark-mode', isDarkActive);

    getThemedElements().forEach(el => {
        if (isDarkActive) {
            el.classList.remove('light-mode');
            el.classList.add('dark-mode');
        } else {
            el.classList.remove('dark-mode');
            el.classList.add('light-mode');
        }
    });

    if (modeButton) {
        modeButton.src = imagePath + (isDarkActive ? 'dark-mode.jpeg' : 'light-mode.jpeg');
        modeButton.alt = isDarkActive ? 'dark mode on' : 'dark mode off';
    }
}

// Apply saved theme on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    applyTheme(true);
}

if (modeButton) {
    modeButton.addEventListener('click', () => {
        const nextIsDark = !document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
        applyTheme(nextIsDark);
    });
}