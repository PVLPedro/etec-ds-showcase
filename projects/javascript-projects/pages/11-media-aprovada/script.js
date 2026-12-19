const button = document.getElementById('button');
const result = document.getElementById('result');
const nameInput = document.getElementById('name');
const gradeInputs = document.querySelectorAll('.grade');

button.addEventListener('click', calc);

function calc() {
    let name = nameInput.value;
    let grades = [];
    let passingGrade = 7;

    gradeInputs.forEach((grade) => {
        if (grade.value) grades.push(Number(grade?.value));
    });

    if (!name || grades.length < 4) {
        result.innerText = 'Insira valores válidos.';
        return;
    }

    let average = grades.reduce((acc, value) => acc + value, 0) / grades.length;

    result.innerText = `A média do aluno ${name} é ${average} e a situação dele é ${average >= passingGrade ? 'aprovado' : 'reprovado'}.`;
}
