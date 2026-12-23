const button = document.getElementById('button');
const text = document.getElementById('text');
const input = document.getElementById('input');

button.addEventListener('click', calc);

function calc() {
    if (!input.value) {
        result.innerText = 'Insira um número primeiro.';
        return;
    }
    result.innerText = '';

    let value = Number(input.value),
        maxOfTable = 10;

    const items = getTableItems(value, maxOfTable);
    const tableElement = createTableTemplate(items, value);
    renderTable(tableElement);
}

function getTableItems(value, maxOfTable) {
    const items = [];

    for (let i = 0; i <= maxOfTable; i++) {
        items.push(value * i);
    }

    return items;
}

function createTableTemplate(items, tableNum) {
    const div = document.createElement('div');
    div.classList.add('table');

    items.forEach((result, index) => {
        const span = document.createElement('span');
        span.classList.add('items');
        span.textContent = `${tableNum} * ${index} = ${result}`;
        div.appendChild(span);
    });

    return div;
}

function renderTable(content) {
    text.replaceChildren(content);
}
