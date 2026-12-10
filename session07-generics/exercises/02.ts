const findById = <T extends { id: number }>(
  items: T[],
  id: number,
): T | undefined => {
  return items.find((item) => item.id === id);
};

// driver
const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
];
const products = [{ id: 10, title: "Phone", price: 900 }];

console.log(findById(users, 2)?.name); // Sara  (typed as the user object!)
console.log(findById(products, 10)?.title); // Phone
console.log(findById(users, 99)); // undefined
