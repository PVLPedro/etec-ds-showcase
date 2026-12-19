const button = document.getElementById('button');
const result = document.getElementById('result');
const wageInput = document.getElementById('wage');

button.addEventListener('click', calc);

function calc() {
    let wage = Number(wageInput.value);
    let minimalWage = 1293.2;

    if (wage <= 0) {
        result.innerText = 'Insira um valor válido.';
        return;
    }

    let amount = wage / minimalWage;

    result.innerText = `Seu salário equivale a ${amount.toFixed(1).replace('.', ',')} ${amount === 1 ? 'salário' : 'salários'} mínimo.`;
}
