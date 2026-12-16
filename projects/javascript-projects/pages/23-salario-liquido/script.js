const result = document.getElementById('result');
const button = document.getElementById('button');
const minutesPerClassInput = document.getElementById('minutesPerClass');
const hourClassValueInput = document.getElementById('hourClassValue');
const classesPerDayInput = document.getElementById('classesPerDay');
const inssDiscountInput = document.getElementById('inssDiscount');

button.addEventListener('click', calc);

function calc() {
    const minutesPerClass = Number(minutesPerClassInput.value);
    const hourClassValue = Number(hourClassValueInput.value);
    const classesPerDay = Number(classesPerDayInput.value);
    const inssDiscount = Number(inssDiscountInput.value);

    const hoursPerClass = minutesPerClass / 60;
    const grossWage = hoursPerClass * hourClassValue * classesPerDay;
    const netWage = grossWage * (1 - inssDiscount / 100);

    result.innerText = `O seu salário líquido é R$ ${netWage.toFixed(2).replace('.', ',')}`;
}
