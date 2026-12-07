const factorial = (a) => {
    let result = 1;
    for(let i = a; i > 1; i--) {
        result *= i;
    }
    return result;
}

console.log(factorial(5));