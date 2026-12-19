const button = document.getElementById('button');
const result = document.getElementById('result');
const inputs = document.querySelectorAll('.input');

button.addEventListener('click', calc);

function calc() {
    let values = [];

    inputs.forEach((input) => {
        if (input.value) values.push(Number(input?.value));
    });

    if (values.length < 3) {
        result.innerText = 'Insira 3 valores válidos.';
        return;
    }

    result.innerText = `Valores ordenados: ${values.sort((a, b) => b - a)}`;
}
