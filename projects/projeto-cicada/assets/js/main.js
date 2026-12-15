const buttons = document.querySelectorAll('.button');
const contents = document.querySelectorAll('.content');

function switchSection(targetId) {
    contents.forEach((content) => {
        content.classList.toggle('is-active', content.id === targetId);
    });
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        switchSection(button.dataset.target);
    });
});

switchSection('home');

const toggleTheme = document.querySelectorAll('.toggle-theme');

toggleTheme.forEach((button) => {
    button.addEventListener('click', () => {
        let currentTheme = localStorage.getItem('theme');

        switch (currentTheme) {
            case 'light':
                localStorage.setItem('theme', 'dark');
                break;
            case 'dark':
                localStorage.setItem('theme', 'light');
                break;
            default:
                localStorage.setItem('theme', 'light');
                break;
        }

        updateTheme();
    });
});

updateTheme();

function updateTheme() {
    let mode = localStorage.getItem('theme');

    if (mode === 'dark') {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
}
