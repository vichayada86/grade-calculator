function addRow() {
  let table = document.getElementById("scoreTable");

  let row = document.createElement("tr");

  row.innerHTML = `
    <td><input type="text" placeholder="เช่น งาน / โปรเจค"></td>
    <td><input type="number" class="score"></td>
  `;

  table.appendChild(row);
}

function calculate() {
  let scores = document.querySelectorAll(".score");
  let total = 0;

  for (let i = 0; i < scores.length; i++) {
    total += parseFloat(scores[i].value) || 0;
  }

  let grade = "";

  if (total >= 80) grade = "A";
  else if (total >= 75) grade = "B+";
  else if (total >= 70) grade = "B";
  else if (total >= 65) grade = "C+";
  else if (total >= 60) grade = "C";
  else if (total >= 55) grade = "D+";
  else if (total >= 50) grade = "D";
  else grade = "F";

  document.getElementById("total").innerText = total;
  document.getElementById("grade").innerText = grade;
}