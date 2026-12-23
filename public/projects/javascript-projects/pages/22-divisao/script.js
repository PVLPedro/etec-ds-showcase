const result = document.getElementById('result');
const button = document.getElementById('button');
const dividendInput = document.getElementById('dividend');
const divisorInput = document.getElementById('divisor');

button.addEventListener('click', calc);

function calc() {
    let dividend = Number(dividendInput.value),
        divisor = Number(divisorInput.value);

    if (!dividend || !divisor) {
        result.innerText = 'Insira os valores.';
        return;
    }

    let quotient = dividend / divisor,
        remainder = dividend % divisor;

    result.innerText = `O Quociente é ${Math.floor(quotient)} e o Resto é ${remainder}`;
}
