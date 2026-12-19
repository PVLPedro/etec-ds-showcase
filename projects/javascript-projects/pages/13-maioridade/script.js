const button = document.getElementById('button');
const result = document.getElementById('result');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');

button.addEventListener('click', calc);

function calc() {
    let name = nameInput.value;
    let age = Number(ageInput.value);

    if (!name || age <= 0) {
        result.innerText = 'Insira valores válidos.';
        return;
    }

    result.innerText = `${name}, você tem ${age}, logo, é ${age >= 18 ? 'maior' : 'menor'} de idade.`;
}
