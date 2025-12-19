let students = [];

// Get elements
const nameInput = document.getElementById("name");
const gradeInput = document.getElementById("grade");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");
const averageText = document.getElementById("average");

// Add student
addBtn.addEventListener("click", function () {

  const name = nameInput.value.trim();
  const grade = Number(gradeInput.value);

  if (name === "") {
    alert("Student name cannot be empty");
    return;
  }

  if (grade < 0 || grade > 100 || isNaN(grade)) {
    alert("Grade must be between 0 and 100");
    return;
  }

  const student = {
    id: Date.now(),
    name: name,
    grade: grade
  };

  students.push(student);

  displayStudents();
  calculateAverage();

  nameInput.value = "";
  gradeInput.value = "";
});

// Display students
function displayStudents() {
  studentList.innerHTML = "";

  students.forEach(function (student) {
    const li = document.createElement("li");
    li.textContent = student.name + " - " + student.grade;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = " Delete";

    deleteBtn.addEventListener("click", function () {
      deleteStudent(student.id);
    });

    li.appendChild(deleteBtn);
    studentList.appendChild(li);
  });
}

// Delete student
function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });

  displayStudents();
  calculateAverage();
}

// Calculate average
function calculateAverage() {
  if (students.length === 0) {
    averageText.textContent = 0;
    return;
  }

  let total = 0;

  students.forEach(function (student) {
    total += student.grade;
  });

  averageText.textContent = (total / students.length).toFixed(2);
}

