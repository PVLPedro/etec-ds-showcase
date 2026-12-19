const button = document.getElementById('button');
const valueInput = document.getElementById('value');
const methodSelect = document.getElementById('method');
const installmentsInput = document.getElementById('installments');
const moreInstallments = document.getElementById('installments');
const result = document.getElementById('result');

button.addEventListener('click', calc);

function calc() {
    let value = Number(valueInput.value);
    let method = Number(methodSelect.value);

    if (value >= 0) {
        result.innerText = 'Insira um valor.';
        return;
    }

    let finalValue = 0;

    if (method === 1) {
        finalValue = value * 0.85;
    } else if (method === 2) {
        finalValue = value * 0.9;
    } else if (method === 3) {
        finalValue = value / 2;
    } else {
        calcMoreInstallments(value);
        return;
    }

    result.innerText = `${method === 3 ? '2 parcelas de' : 'O valor final é'} ${formatValue(finalValue)}`;
}

function calcMoreInstallments(value) {
    let installments = Number(installmentsInput.value);

    if (!installments || installments <= 2) {
        result.innerText = 'Insira o número de parcelas válidas';
        return;
    }

    let installmentsValue = 0;

    installmentsValue = value * 1.1;
    finalValue = installmentsValue * installments;
    result.innerText = `${installments} parcelas de ${formatValue(installmentsValue)} cada, totalizando ${formatValue(finalValue)}`;
}

function formatValue(value) {
    return value.toFixed(2).replace('.', ',');
}
