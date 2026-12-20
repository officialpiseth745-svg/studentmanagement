
// 1. LOAD DATA FROM ARRAY
let students = [
    {
        id: 1,
        name: "Kosal",
        age: 23,
        gender: "Male",
        studentClass: "Class A",
        time: "Morning",
        phone: "012345678"
    },
    {
        id: 2,
        name: "Piseth",
        age: 21,
        gender: "Female",
        studentClass: "Class B",
        time: "Afternoon",
        phone: "098765432"
    }
];

let nextId = 3;
let editId = null;


// 2. DISPLAY STUDENTS IN TABLE
function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    if (students.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center">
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
                <td>${student.studentClass}</td>
                <td>${student.time}</td>
                <td>${student.phone}</td>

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


// 3. ADD AND UPDATE STUDENT
function saveStudent() {

    let name = document.getElementById("studentName").value.trim();

    let age = document.getElementById("studentAge").value;

    let gender = document.getElementById("studentGender").value;

    let studentClass = document.getElementById("studentClass").value;

    let time = document.getElementById("studentTime").value;

    let phone = document.getElementById("studentPhone").value.trim();


    // VALIDATION
    if (
        name === "" ||
        age === "" ||
        gender === "" ||
        studentClass === "" ||
        time === "" ||
        phone === ""
    ) {
        alert("Please fill in all information!");
        return;
    }

    if (Number(age) <= 0) {
        alert("Age must be greater than 0!");
        return;
    }

    if (!/^[0-9]{8,15}$/.test(phone)) {
        alert("Please enter a valid phone number (8-15 digits)!");
        return;
    }


    // ADD STUDENT
    if (editId === null) {

        let newStudent = {
            id: nextId++,
            name: name,
            age: Number(age),
            gender: gender,
            studentClass: studentClass,
            time: time,
            phone: phone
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
            students[index].studentClass = studentClass;
            students[index].time = time;
            students[index].phone = phone;

            alert("Student updated successfully!");
        }
    }

    displayStudents();

    clearForm();
}


// 4. EDIT STUDENT
function editStudent(id) {

    let student = students.find(function(s) {
        return s.id === id;
    });

    if (student) {

        editId = id;

        document.getElementById("studentName").value = student.name;

        document.getElementById("studentAge").value = student.age;

        document.getElementById("studentGender").value = student.gender;

        document.getElementById("studentClass").value = student.studentClass;

        document.getElementById("studentTime").value = student.time;

        document.getElementById("studentPhone").value = student.phone;

        document.getElementById("formTitle").innerText = "Update Student";

        document.getElementById("submitBtn").innerText = "Update Student";
    }
}


// 5. DELETE STUDENT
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


// 6. CLEAR FORM AND RESET TO ADD MODE
function clearForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("studentAge").value = "";

    document.getElementById("studentGender").value = "";

    document.getElementById("studentClass").value = "";

    document.getElementById("studentTime").value = "";

    document.getElementById("studentPhone").value = "";
    editId = null;
    document.getElementById("formTitle").innerText = "Add Student";

    document.getElementById("submitBtn").innerText = "Add Student";
}
// 7. INITIAL DISPLAY
displayStudents();