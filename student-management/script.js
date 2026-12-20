
// 1. LOAD DATA FROM ARRAY
let students = [
    {
        id: 1,
        name: "kosal",
        age: 23,
        gender: "Male"
    },
    {
        id: 2,
        name: "Piseth",
        age: 21,
        gender: "Female"
    },
   
];
let nextId = 3;
let editId = null;
// DISPLAY STUDENTS IN TABLE
function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";
    if (students.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center">
                    No students found
                </td>
            </tr>
        `;
        return;
    }
    students.forEach(function(student) {
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editStudent(${student.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}
// 2. ADD AND UPDATE STUDENT
function saveStudent() {

    let name = document.getElementById("studentName").value.trim();

    let age = document.getElementById("studentAge").value;

    let gender = document.getElementById("studentGender").value;

    if (name === "" || age === "" || gender === "") {
        alert("Please fill in all information!");
        return;
    }

    if (Number(age) <= 0) {
        alert("Age must be greater than 0!");
        return;
    }
    // ADD STUDENT
    if (editId === null) {
        let newStudent = {
            id: nextId++,
            name: name,
            age: Number(age),
            gender: gender
        };
        students.push(newStudent);

        alert("Student added successfully!");
    }

    // UPDATE STUDENT
    else {
        let index = students.findIndex(function(student) {
            return student.id === editId;
        });
        if (index !== -1) {

            students[index].name = name;
            students[index].age = Number(age);
            students[index].gender = gender;
        }

        alert("Student updated successfully!");

    }
    displayStudents();
    clearForm();

}
// 3. EDIT STUDENT
function editStudent(id) {
    let student = students.find(function(s) {
        return s.id === id;
    });
    if (student) {
        editId = id;
        document.getElementById("studentName").value = student.name;
        document.getElementById("studentAge").value = student.age;
        document.getElementById("studentGender").value = student.gender;
        document.getElementById("formTitle").innerText = "Update Student";
        document.getElementById("submitBtn").innerText = "Update Student";
    }
}
// 4. DELETE STUDENT
function deleteStudent(id) {
    let confirmDelete = confirm("Are you sure you want to delete this student?");
    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.id !== id;
        });
        if (editId === id) {
            clearForm();
        }
        displayStudents();
        alert("Student deleted successfully!");

    }
}
// CLEAR FORM AND RESET TO ADD MODE
function clearForm() {
    document.getElementById("studentName").value = "";
    document.getElementById("studentAge").value = "";
    document.getElementById("studentGender").value = "";
    editId = null;
    document.getElementById("formTitle").innerText = "Add Student";
    document.getElementById("submitBtn").innerText = "Add Student";
}
// INITIAL DISPLAY
displayStudents();
