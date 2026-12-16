const button = document.getElementById('button');
const text = document.getElementById('text');

button.addEventListener('click', calc);

let totalTables = 10;

function calc() {
    button.classList.add('hidden');

    text.innerHTML = '';

    for (let tableNum = 1; tableNum <= totalTables; tableNum++) {
        const items = getTableItems(tableNum);
        const tableElement = createTableTemplate(items, tableNum);
        renderTable(tableElement);
    }
}

function getTableItems(tableNum) {
    const items = [];

    for (let i = 0; i <= totalTables; i++) {
        items.push(tableNum * i);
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
    text.append(content);
}
