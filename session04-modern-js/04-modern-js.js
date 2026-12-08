const fruits = ["apple", "banana", "Pineapple"];

fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});

console.log("############################");

const numberedFruits = fruits.map((fruit, index) => `${index}: ${fruit}`);
console.log(numberedFruits);

const products = [
    {name: "Phone", price: 900},
    {name: "Case", price: 20},
    {name: "Laptop", price: 1000},
];

const cheap = products.filter((product) => product.price < 1000);
console.log(products);
console.log(cheap);
