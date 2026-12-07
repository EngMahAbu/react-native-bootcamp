const sumDigits = (number) => {
  let sum = 0;
  while (number > 0) {
    const digit = number % 10;
    console.log(digit);
    sum += digit;
    number = Math.floor(number / 10);
  }
  return sum;
};

// console.log(sumDigits(5));
console.log(sumDigits(12345));
