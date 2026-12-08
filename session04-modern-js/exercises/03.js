// My solution (doesn't completely work)
const todos = [{ name: "start RN", done: false }]; // bootcamp suggested an ID but I ignored it.

const add = ({ name, done }, oldArr) => [...oldArr, { name, done }]; // working fine
// const remove = ({ name, done }, oldArr) => todos. // incomplete
const toggle = (name, oldArr) => {
  // incomplete
  const index = oldArr.findIndex({ name: name });
  const updatedTodo = (oldArr[index].done = !oldArr[index].done);
  oldArr[index] = updatedTodo;
};

// driver
// console.log(todos);
// const afterAdd = add({ name: "Learn JS", done: false }, todos);
// console.log(afterAdd);
// const afterRemove = remove({ name: "start RN", done: false }, afterAdd);
// console.log(afterRemove);

const remove = ({ name, done }, oldArr) =>
  oldArr.filter((todo) => todo.name !== name);

const markAsDone = (name, oldArr) =>
  oldArr.map((todo) => (todo.name === name ? { ...todo, done: true } : todo));

// new driver
console.log(todos);
const afterAdd = add({ name: "Learn JS", done: false }, todos);
console.log(afterAdd);
const afterRemove = remove({ name: "start RN", done: false }, afterAdd);
console.log(afterRemove);
const afterDone = markAsDone("Learn JS", afterRemove);
console.log(afterDone);
