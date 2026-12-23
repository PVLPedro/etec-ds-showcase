const button = document.getElementById('button');
const result = document.getElementById('result');
const selectA = document.getElementById('selectA');
const selectB = document.getElementById('selectB');

button.addEventListener('click', calc);

function calc() {
    let valueA = selectA.value;
    let valueB = selectB.value;

    result.innerText = `Valor A é ${checkBoolean(valueA)} e o Valor B é ${checkBoolean(valueB)}. Os dois são ${valueA === valueB ? 'iguais' : 'diferentes'}`;
}

function checkBoolean(value) {
    if (value === 'true') return 'VERDADEIRO';
    return 'FALSO';
}
