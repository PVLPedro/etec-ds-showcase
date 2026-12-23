const button = document.getElementById('button');
const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const result = document.getElementById('result');

button.addEventListener('click', calc);

function calc() {
    let valueA = Number(inputA.value);
    let valueB = Number(inputB.value);

    if (!valueA || !valueB) {
        result.innerText = `Insira os valores.`;
        return;
    }

    const values = [valueA, valueB];

    valueB = values[0];
    valueA = values[1];

    result.innerText = `Agora, o valor de A é ${valueA} e o valor de B é ${valueB}`;
}
