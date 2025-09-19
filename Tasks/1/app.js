let numbers = [];

function generateNumbers() {
  numbers = [];
  const tableBody = document.querySelector("#numberTable tbody");
  tableBody.innerHTML = "";

  for (let i = 0; i < 30; i++) {
    const randomNum = Math.floor(Math.random() * 100);
    numbers.push(randomNum);
    appendRow(i + 1, randomNum);
  }
}

function addRandomNumber() {
  const randomNum = Math.floor(Math.random() * 100);
  numbers.push(randomNum);
  appendRow(numbers.length, randomNum);
}

function appendRow(index, number) {
  const tableBody = document.querySelector("#numberTable tbody");
  const row = document.createElement("tr");

  const indexCell = document.createElement("td");
  indexCell.textContent = index;

  const numberCell = document.createElement("td");
  numberCell.textContent = number;

  row.appendChild(indexCell);
  row.appendChild(numberCell);
  tableBody.appendChild(row);
}
