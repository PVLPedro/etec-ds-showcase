const toggleButtons = document.querySelectorAll('.button');

toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const cards = document.querySelectorAll(`.${btn.dataset.target}`);

        cards.forEach((card) => {
            card.classList.toggle('show');
        });
    });
});
