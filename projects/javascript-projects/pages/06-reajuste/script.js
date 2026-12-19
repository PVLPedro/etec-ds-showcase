const button = document.getElementById('button');
const result = document.getElementById('result');
const valueInput = document.getElementById('value');

button.addEventListener('click', calc);

function calc() {
    let value = Number(valueInput.value);

    if (!value) {
        result.innerText = 'Insira um valor.';
        return;
    }

    value = value * 1.05;

    result.innerText = `O reajuste é de ${value.toFixed(2).replace('.', ',')}`;
}
