const button = document.getElementById('button');
const result = document.getElementById('result');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');

const resultsMap = [
    'Abaixo de 18,5 | Abaixo do peso',
    'Entre 18,5 e 24,9 | Peso ideal',
    'Entre 25,0 e 29,9 | Pouco acima do peso',
    'Entre 30,0 e 34,9 | Obesidade grau I',
    'Entre 35,0 e 39,9 | Obesidade grau II',
    'Maior ou igual a 40 | Obesidade grau III',
];

button.addEventListener('click', calc);

function calc() {
    const weight = Number(weightInput.value);
    const height = Number(heightInput.value) / 100;

    if (weight <= 0 || height <= 0) {
        result.innerText = 'Insira valores válidos.';
        return;
    }

    const imc = weight / height ** 2;
    let resultNum = 0;

    if (imc < 18.5) {
        resultNum = 0;
        result.style.color = '#ffffb2';
    } else if (imc < 25) {
        resultNum = 1;
        result.style.color = '#dbffb2';
    } else if (imc < 30) {
        resultNum = 2;
        result.style.color = '#ffffb2';
    } else if (imc < 35) {
        resultNum = 3;
        result.style.color = '#ffd7b2';
    } else if (imc < 40) {
        resultNum = 4;
        result.style.color = '#ffc8b2';
    } else {
        resultNum = 5;
        result.style.color = '#ffb2b2';
    }

    const formattedImc = imc.toFixed(2).replace('.', ',');
    result.innerText = `IMC: ${formattedImc} | ${resultsMap[resultNum]}`;
}
