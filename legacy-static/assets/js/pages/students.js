import { students } from "../../data/students.js";

const body = document.getElementById("students-table-body");
const searchInput = document.getElementById("student-search");

function renderRows(list) {
  body.innerHTML = list
    .map(
      (student) => `
      <tr>
        <td>${student.rollNo}</td>
        <td>${student.name}</td>
        <td>${student.className}</td>
        <td>${student.guardian}</td>
        <td>${student.phone}</td>
      </tr>
    `
    )
    .join("");
}

if (body && searchInput) {
  renderRows(students);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = students.filter(
      (student) =>
        student.name.toLowerCase().includes(query) || student.rollNo.toLowerCase().includes(query)
    );
    renderRows(filtered);
  });
}
