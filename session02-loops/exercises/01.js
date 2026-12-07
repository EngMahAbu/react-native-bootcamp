const multiply = (a, b) => {
    let result = 0;
    for(let i = 1; i <= a; i++) {
        result += b;
    }
    return result;
}

console.log(multiply(2, 3));