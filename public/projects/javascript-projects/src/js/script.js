document.querySelectorAll('.imagem').forEach((icone) => {
    icone.addEventListener('click', () => {
        icone.closest('.card').classList.toggle('exp');
    });
});
