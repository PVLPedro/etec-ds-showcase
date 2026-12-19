const button = document.getElementById('button');
const result = document.getElementById('result');
const gradeInputs = document.querySelectorAll('.grade');

button.addEventListener('click', calc);

function calc() {
    let grades = [];

    gradeInputs.forEach((grade) => {
        if (grade.value) grades.push(Number(grade?.value));
    });

    if (grades.length < 3) {
        result.innerText = 'Insira valores válidos.';
        return;
    }

    let average = grades.reduce((acc, value) => acc + value, 0) / grades.length;

    result.innerText = `A média do aluno é ${average}.`;
}
