"use strict";

let people = [];
let counter = 1;
let editIndex = null;

function validPhone(phone) {
  let pattern = /^(07\d{8}|\+937\d{8})$/;
  return pattern.test(phone);
}

function renderTable() {
  const table = document.getElementById("table");

  table.innerHTML = `
    <tr>
        <th>ID</th>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Age</th>
        <th>Address</th>
        <th>Sickness Type</th>
        <th>Phone Number</th>
        <th>Edit / Delete</th>
    </tr>
  `;

  if (people.length === 0) {
    let row = table.insertRow();
    let cell = row.insertCell(0);
    cell.colSpan = 8;
    cell.innerText = "No data available! :(";
    cell.style.textAlign = "center";
    return;
  }
  people.forEach((person, index) => {
    const row = table.insertRow();

    row.insertCell(0).innerText = index + 1;
    row.insertCell(1).innerText = person.name;
    row.insertCell(2).innerText = person.last;
    row.insertCell(3).innerText = person.age;
    row.insertCell(4).innerText = person.address;
    row.insertCell(5).innerText = person.sickness;
    row.insertCell(6).innerText = person.phone;

    const action = row.insertCell(7);

    action.innerHTML = `
    <button class='edit-btn' onclick="editRow(${index})">Edit</button>
    <button class='delete-btn' onclick="deleteRow(${index})">Delete</button>
    `;
  });
}

function addPerson(name, last, age, address, sickness, phone) {
  people.push({
    id: counter++,
    name,
    last,
    age,
    address,
    sickness,
    phone,
  });

  renderTable();
}
// Delete Button
function deleteRow(index) {
  if (!confirm("Are you sure you want to delete?")) return;

  people.splice(index, 1);
  renderTable();
}

// Edit Button
function editRow(index) {
  editIndex = index;

  const person = people[index];

  document.getElementById("fname").value = person.name;
  document.getElementById("lname").value = person.last;
  document.getElementById("age").value = person.age;
  document.getElementById("address").value = person.address;
  document.getElementById("sickness").value = person.sickness;

  document.getElementById("phone").value = person.phone;

  openModal();
}
// Add Button
function addFromForm() {
  const name = document.getElementById("fname").value.trim();
  const last = document.getElementById("lname").value.trim();
  const age = document.getElementById("age").value.trim();
  const address = document.getElementById("address").value.trim();
  const sickness = document.getElementById("sickness").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !last || !age || !address || !sickness || !phone) {
    alert("All fields are required!");
    return;
  }

  if (!validPhone(phone)) {
    alert("Invalid Afghan phone number!");
    return;
  }

  if (editIndex === null) {
    addPerson(name, last, age, address, sickness, phone);
  } else {
    people[editIndex] = {
      id: people[editIndex].id,
      name,
      last,
      age,
      address,
      sickness,
      phone,
    };

    editIndex = null;
    renderTable();
  }

  clearInputs();
  closeModal();
}

function clearInputs() {
  document.getElementById("fname").value = "";
  document.getElementById("lname").value = "";
  document.getElementById("age").value = "";
  document.getElementById("address").value = "";
  document.getElementById("sickness").value = "";
  document.getElementById("phone").value = "";
}

function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function (e) {
  const modal = document.getElementById("modal");
  if (e.target === modal) closeModal();
};

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
  if (e.key === "Enter") addFromForm();
});

renderTable();
