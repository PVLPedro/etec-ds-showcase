const button = document.getElementById('button');
const result = document.getElementById('result');
const valueInput = document.getElementById('value');

button.addEventListener('click', calc);

function calc() {
    let value = Number(valueInput.value);

    if (!value) {
        result.innerText = 'Insira um número.';
        return;
    }

    result.innerText = `O número ${value} tem ${value + 1} como sucessor e o ${value - 1} como antecessor.`;
}
