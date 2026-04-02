function addSubject() {
  let table = document.getElementById("tableBody");

  let row = document.createElement("tr");

  row.innerHTML = `
    <td><input type="text" placeholder="CS101"></td>
    <td><input type="number" class="credit"></td>
    <td>
      <select class="grade">
        <option value="4">A</option>
        <option value="3.5">B+</option>
        <option value="3">B</option>
        <option value="2.5">C+</option>
        <option value="2">C</option>
        <option value="1.5">D+</option>
        <option value="1">D</option>
        <option value="0">F</option>
      </select>
    </td>
  `;

  table.appendChild(row);
}

function calculate() {
  let oldCredit = parseFloat(document.getElementById("oldCredit").value) || 0;
  let oldPoint = parseFloat(document.getElementById("oldPoint").value) || 0;

  let credits = document.querySelectorAll(".credit");
  let grades = document.querySelectorAll(".grade");

  let sumCredit = 0;
  let sumPoint = 0;

  for (let i = 0; i < credits.length; i++) {
    let c = parseFloat(credits[i].value) || 0;
    let g = parseFloat(grades[i].value) || 0;

    sumCredit += c;
    sumPoint += c * g;
  }

  let newGPA = sumPoint / sumCredit || 0;
  let totalCredit = oldCredit + sumCredit;
  let totalGPA = (oldPoint + sumPoint) / totalCredit || 0;

  // แสดงผล
  document.getElementById("oldCreditDisplay").innerText = oldCredit;
  document.getElementById("oldGPA").innerText = (oldPoint / oldCredit || 0).toFixed(2);

  document.getElementById("newCredit").innerText = sumCredit;
  document.getElementById("newGPA").innerText = newGPA.toFixed(2);

  document.getElementById("totalCredit").innerText = totalCredit;
  document.getElementById("totalGPA").innerText = totalGPA.toFixed(2);

  // สถานภาพ
  let status = "";
  if (totalGPA < 1.50) status = "พ้นสภาพ";
  else if (totalGPA < 1.75) status = "โปรต่ำ";
  else if (totalGPA < 2.00) status = "โปรสูง";
  else status = "ปกติ";

  document.getElementById("status").innerText = status;
}