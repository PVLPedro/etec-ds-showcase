const button = document.getElementById('button');
const result = document.getElementById('result');
const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');

button.addEventListener('click', calc);

function calc() {
    let valueA = Number(inputA.value);
    let valueB = Number(inputB.value);

    if (!valueA || !valueB) {
        result.innerText = 'Insira os valores.';
        return;
    }

    let calculation = 0;

    if (valueA === valueB) {
        calculation = valueA + valueB;
        result.innerText = `${valueA} é igual a ${valueB}, logo, a soma é ${calculation}`;
    } else {
        calculation = valueA * valueB;
        result.innerText = `${valueA} é diferente de ${valueB}, logo, o produto é ${calculation}`;
    }
}
