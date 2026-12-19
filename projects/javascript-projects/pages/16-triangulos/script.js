const button = document.getElementById('button');
const lineA = document.getElementById('lineA');
const lineB = document.getElementById('lineB');
const lineC = document.getElementById('lineC');

button.addEventListener('click', calc);

function calc() {
    let lineAValue = Number(lineA.value);
    let lineBValue = Number(lineB.value);
    let lineCValue = Number(lineC.value);

    if (!lineAValue || !lineBValue || !lineCValue) {
        result.innerText = 'Insira valores válidos';
        return;
    }

    if (lineAValue === lineBValue && lineBValue === lineCValue) {
        result.innerText = 'O triângulo é equilátero.';
    } else if (lineAValue === lineBValue || lineAValue === lineCValue || lineBValue === lineCValue) {
        result.innerText = 'O triângulo é isóceles.';
    } else {
        result.innerText = 'O triângulo é escaleno.';
    }
}
