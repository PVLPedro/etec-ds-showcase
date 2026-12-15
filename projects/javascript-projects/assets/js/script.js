// Painel lateral das atividades (9, 12 e 24):
// clicar no ícone (.imagem) abre/fecha o painel. O CSS faz a animação a partir da classe .exp.
document.querySelectorAll('.imagem').forEach((icone) => {
    icone.addEventListener('click', () => {
        icone.closest('.cartao').classList.toggle('exp');
    });
});
