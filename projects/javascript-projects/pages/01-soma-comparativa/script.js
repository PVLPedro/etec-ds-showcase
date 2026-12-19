const button = document.getElementById('button');
const result = document.getElementById('result');
const inputs = document.querySelectorAll('.input');

button.addEventListener('click', calc);

function calc() {
    let valueA = Number(inputs[0].value);
    let valueB = Number(inputs[1].value);
    let valueC = Number(inputs[2].value);
    let valueD = valueA + valueB;

    let comparison = checkValues([valueC, valueD]);

    result.innerText = `${valueA} + ${valueB} é ${valueD}, ${comparison} ${valueC}`;
}

function checkValues(values) {
    if (values[0] < values[1]) return 'maior que';
    if (values[0] === values[1]) return 'igual a';
    if (values[0] > values[1]) return 'menor que';
}
