const result = document.getElementById('result');
const button = document.getElementById('button');
const timeInput = document.getElementById('tempo');
const distanceInput = document.getElementById('dista');

button.addEventListener('click', calc);

function calc() {
    let time = Number(timeInput.value);
    let distance = Number(distanceInput.value);

    if (!time || !distance) {
        result.innerText = 'Insira os valores.';
        return;
    }

    let consumption = 12;

    let averageSpeed = (distance / time).toFixed(1);
    let liters = (distance / consumption).toFixed(1);

    if (time === 0 || distance === 0) {
        result.innerText = 'Valores inválidos';
    } else {
        result.innerText = `A velocidade média da viagem é ${averageSpeed} km/h e a quantidade de gasolina gasta foi de ${liters} litros`;
    }
}
