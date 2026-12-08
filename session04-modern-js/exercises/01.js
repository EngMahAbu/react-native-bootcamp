const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const sum = (nums) => nums.reduce((acc, num) => acc + num, 0);
const max = (nums) => nums.reduce((acc, num) => num > acc ? num : acc, nums[0]); // showed solution
const evens = (nums) => nums.filter((num) => num % 2 === 0);
const doubles = (nums) => nums.map((num) => num * 2);

console.log(numbers);
console.log(sum(numbers));
console.log(max(numbers));
console.log(evens(numbers));
console.log(doubles(numbers));
