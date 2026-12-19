const monthsMap = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
];

const button = document.getElementById('button');
const dateInput = document.getElementById('date');
const result = document.getElementById('result');

const dateNow = new Date();

let dayNow = dateNow.getDate();
let monthNow = monthsMap[dateNow.getMonth()];
let yearNow = dateNow.getFullYear();

text.innerText = `Dia de hoje: ${dayNow} de ${monthNow} de ${yearNow}`;

button.addEventListener('click', calc);

function calc() {
    if (!dateInput.value) {
        result.innerText = 'Selecione uma data válida.';
        return;
    }

    const [yearInput, monthInput, dayInput] = dateInput.value.split('-').map(Number);

    let days = dateNow.getDate() - dayInput;
    let months = dateNow.getMonth() + 1 - monthInput;
    let years = dateNow.getFullYear() - yearInput;

    if (days < 0) {
        months--;
        days += new Date(dateNow.getFullYear(), dateNow.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    if (years < 0) {
        result.innerText = 'A data de nascimento não pode estar no futuro.';
        return;
    }

    result.innerText = `Você viveu ${years} anos, ${months} meses e ${days} dias.`;
}
