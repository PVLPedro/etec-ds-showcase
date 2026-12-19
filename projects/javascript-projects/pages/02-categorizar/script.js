const button = document.getElementById('button');
const result = document.getElementById('result');
const input = document.getElementById('input');

button.addEventListener('click', calc);

function calc() {
    let value = Number(input.value);

    result.innerText = `${value} é ${checkNumber(value)}`;
}

function checkNumber(value) {
    if (value % 2 === 0) return 'PAR';
    return 'ÍMPAR';
}
