type Operation = "+" | "-" | "*" | "/";

function calculate(
  a: number,
  operation: Operation,
  b: number,
): number | string {
  switch (operation) {
    case "+":
      return add(3, 2);
      break;
    case "-":
      return remove(3, 2);
      break;
    case "*":
      return multiply(3, 2);
      break;
    case "/":
      return divide(3, 2);
      break;
  }
}

const add = (a: number, b: number) => a + b;
const remove = (a: number, b: number) => a - b;
const multiply = (a: number, b: number) => a * b;
const divide = (a: number, b: number): number | string => {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
};

// run
console.log(calculate(2, "+", 3));
console.log(calculate(2, "-", 3));
console.log(calculate(2, "*", 3));
console.log(calculate(2, "/", 3));
// console.log(calculate(2, "t", 3));
