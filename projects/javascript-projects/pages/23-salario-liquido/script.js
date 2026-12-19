const result = document.getElementById('result');
const button = document.getElementById('button');
const minutesPerClassInput = document.getElementById('minutesPerClass');
const hourClassValueInput = document.getElementById('hourClassValue');
const classesPerDayInput = document.getElementById('classesPerDay');
const inssDiscountInput = document.getElementById('inssDiscount');

button.addEventListener('click', calc);

function calc() {
    let minutesPerClass = Number(minutesPerClassInput.value);
    let hourClassValue = Number(hourClassValueInput.value);
    let classesPerDay = Number(classesPerDayInput.value);
    let inssDiscount = Number(inssDiscountInput.value);

    if (!minutesPerClass || !hourClassValue || !classesPerDay || !inssDiscount) {
        result.innerText = 'Insira os valores.';
        return;
    }

    let hoursPerClass = minutesPerClass / 60;
    let grossWage = hoursPerClass * hourClassValue * classesPerDay;
    let netWage = grossWage * (1 - inssDiscount / 100);

    result.innerText = `O seu salário líquido é R$ ${netWage.toFixed(2).replace('.', ',')}`;
}
