const result = document.getElementById('result');
const button = document.getElementById('button');

button.addEventListener('click', calc);

function calc() {
    let height = {
        francisco: 150,
        sara: 110,
    };

    let years = 0;

    while (height.francisco >= height.sara) {
        height.francisco += 2;
        height.sara += 3;
        years++;
    }

    result.innerText = `Sara passará Francisco em ${years} anos`;
}
