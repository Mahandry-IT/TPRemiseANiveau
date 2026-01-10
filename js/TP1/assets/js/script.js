
function getNumbers() {
    const input = document.getElementById('numbers').value;
    let numbers = checkNumber(input);
    return numbers.map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
}

function checkNumber(num) {
    try {
        if(num && num.includes(',')) {
            return num.trim().split(',');
        }
    } catch (e) {
        console.error("Erreur lors de la vérification du nombre :", e);
        alert("Une erreur est survenue lors de la vérification des nombres.");
    }
    return [];
}

function genererateParityTable(numbers) {
    const paritySection = document.getElementById('parity-number');
    paritySection.style.display = 'block';

    const tableBody = document.getElementById('table-body-parity');
    tableBody.innerHTML = '';

    numbers.forEach((number) => {
        const row = document.createElement('tr');
        const cellValue = document.createElement('td');
        const cellType = document.createElement('td');
        cellValue.textContent = number;
        cellType.textContent = number % 2 === 0 ? "Pair" : "Impair";
        row.appendChild(cellValue);
        row.appendChild(cellType);
        tableBody.appendChild(row);
    });
}

function sortNumbersAscending(numbers) {
    numbers.sort((a, b) => a - b);

    const result = [];

    let left = 0;
    let right = numbers.length - 1;

    while (left <= right) {
    if (left !== right) {
        result.push(numbers[right]);
        result.push(numbers[left]);
    } else {
        result.push(numbers[left]);
    }
    right--;
    left++;
    } 

    return result;
}

function genererateParityOrderedTable(numbers) {
    const paritySection = document.getElementById('parity-number-ordered');
    paritySection.style.display = 'block';

    const tableBody = document.getElementById('table-body-parity-ordered');
    tableBody.innerHTML = '';

    numbers = sortNumbersAscending(numbers);

    numbers.forEach((number) => {
        const row = document.createElement('tr');
        const cellValue = document.createElement('td');
        const cellType = document.createElement('td');
        cellValue.textContent = number;
        cellType.textContent = number % 2 === 0 ? "Pair" : "Impair";
        row.appendChild(cellValue);
        row.appendChild(cellType);
        tableBody.appendChild(row);
    });
}


function generateTableData(){
    const numbers = getNumbers();
    if(numbers.length === 0){
        alert("Veuillez entrer au moins un nombre valide.");
    }

    genererateParityTable(numbers);
    genererateParityOrderedTable(numbers);
}