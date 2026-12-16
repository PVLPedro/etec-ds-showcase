const button = document.getElementById('button');
const result = document.getElementById('result');

button.addEventListener('click', calc);

function calc() {
    let min = 0;
    let max = 100;
    let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

    result.innerText = randomNum;
}
