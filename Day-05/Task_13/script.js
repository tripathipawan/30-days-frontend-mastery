const students = [
  { name: "Amit", marks: 85 },
  { name: "Priya", marks: 45 },
  { name: "Rahul", marks: 92 },
  { name: "Sneha", marks: 38 },
  { name: "Vikas", marks: 60 }
];

function getGrade(marks) {
  if (marks > 90) {
    return "A";
  } else if (marks > 75) {
    return "B";
  } else if (marks > 60) {
    return "C";
  } else if (marks > 40) {
    return "D";
  } else {
    return "F";
  }
}

function printResults(studentList) {
  for (let i = 0; i < studentList.length; i++) {
    let student = studentList[i];
    let grade = getGrade(student.marks);
    console.log(student.name + ": " + student.marks + " - Grade " + grade);
  }
}

printResults(students);