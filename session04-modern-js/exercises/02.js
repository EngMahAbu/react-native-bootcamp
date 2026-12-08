// My solution
const scores = [100, 20, 33, 40, 53, 63, 76, 80, 50, 92];

const passed = (scores) => scores.filter((score) => score >= 50);
function logStudent(nums) {
  console.log(
    nums.map((score, index) => `Student ${index + 1} score is ${score}`),
  );
}

console.log(scores);
const passedOnly = passed(scores);
console.log(passedOnly);
logStudent(passedOnly);

console.log("########################");

// Reference Solution
const students = [
  { name: "Ali", score: 20 },
  { name: "Khaled", score: 53 },
  { name: "Omar", score: 92 },
  { name: "Ahmed", score: 76 },
  { name: "Islam", score: 40 },
  { name: "Taha", score: 33 },
];

const report = (students) =>
  students
    .filter((student) => student.score >= 50)
    .map((student, index) => `Student ${index + 1} score is ${student.score}`);

const studentsReport = report(students);
studentsReport.forEach((line) => console.log(line));
