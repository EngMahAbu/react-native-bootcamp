// 1- student interface
interface Student {
  name: string;
  score: number;
}

// 3- typed array
const students: Student[] = [
  { name: "Ali", score: 20 },
  { name: "Khaled", score: 53 },
  { name: "Omar", score: 92 },
  { name: "Ahmed", score: 76 },
  { name: "Islam", score: 40 },
  { name: "Taha", score: 33 },
];

// return type infered
// 4- default passing score
const passingReport = (students: Student[], passScore: number = 50) =>
  students
    .filter((student) => student.score >= passScore)
    .map((student, index) => `Student ${index + 1} score is ${student.score}`);

const studentsReport = passingReport(students);
studentsReport.forEach((line) => console.log(line));
