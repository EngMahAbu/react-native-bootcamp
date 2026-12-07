function calculate(a, operation, b) {
  switch (operation) {
    case "+":
      console.log("Adding: ", add(3, 2));
      break;
    case "-":
      console.log("Removing: ", remove(3, 2));
      break;
    case "*":
      console.log("Multiplying: ", multiply(3, 2));
      break;
    case "/":
      console.log("Dividing: ", divide(3, 2));
      break;
  }
}

const add = (a, b) => a + b;
const remove = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
};

// run
calculate(2, "+", 3);
calculate(2, "-", 3);
calculate(2, "*", 3);
calculate(2, "/", 3);
