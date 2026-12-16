const invert = document.getElementById('invert');
const description = document.getElementById('description');
const result = document.getElementById('result');
const input = document.getElementById('input');
const button = document.getElementById('button');

let conversion = document.body.dataset.conversion || 'FahrenheitToCelsius';

invert.addEventListener('click', () => {
    conversion = conversion === 'CelsiusToFahrenheit' ? 'FahrenheitToCelsius' : 'CelsiusToFahrenheit';

    document.body.dataset.conversion = conversion;
    update();
});

function update() {
    if (conversion === 'CelsiusToFahrenheit') {
        description.innerText = 'Insira uma temperatura em Celsius e essa será convertida para Fahrenheit.';
    } else {
        description.innerText = 'Insira uma temperatura em Fahrenheit e essa será convertida para Celsius.';
    }
}

button.addEventListener('click', calc);

function calc() {
    if (!input.value) {
        result.innerText = 'Insira um valor primeiro.';
        return;
    }

    const value = Number(input.value);
    const formattedInput = formatValue(value);

    if (conversion === 'CelsiusToFahrenheit') {
        const converted = value * 1.8 + 32;
        const formattedOutput = formatValue(converted);
        result.innerText = `${formattedInput}º Celsius é igual a ${formattedOutput}º Fahrenheit.`;
    } else {
        const converted = (5 * (value - 32)) / 9;
        const formattedOutput = formatValue(converted);
        result.innerText = `${formattedInput}º Fahrenheit é igual a ${formattedOutput}º Celsius.`;
    }
}

function formatValue(value) {
    return value.toFixed(1).replace('.', ',');
}

update();
