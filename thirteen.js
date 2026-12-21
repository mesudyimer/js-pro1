let students = [];

function addStudent() {

    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let department = document.getElementById("department").value;

    if (name === '' || id === '' || department === '') {
        alert("Please fill all fields!");
        return;
    }

    let student = {
        name: name,
        id: id,
        department: department
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("id").value = "";
    document.getElementById("department").value = "";
}

function displayStudents() {

    let table = document.getElementById("studentList");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        let row = table.insertRow();

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.department}</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;
    });

    document.getElementById("total").innerText = students.length;
}

function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("id").value = student.id;
    document.getElementById("department").value = student.department;

    students.splice(index, 1);

    displayStudents();
}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}

document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let rows = document.getElementById("studentList").rows;

    for (let i = 0; i < rows.length; i++) {

        let studentName = rows[i].cells[0].innerText.toLowerCase();

        if (studentName.includes(searchValue)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }

});