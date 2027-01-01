// Калькулятор


// Счет

       


function calculate(a, operator, b) {
        if (operator === '+') {
            return a + b;
        } else if(operator === '-') {
            return a - b;
        } else if(operator === '*') {
            return a * b;
        } else if(operator === '/') {
            return a / b;
        } else {
            return 'Неизвестный оператор'
        }
    
}

console.log(calculate(5 ,'+', 10));
console.log(calculate(5, '-', 3));
console.log(calculate(50, '*', 10));
console.log(calculate(500, '/', 25));
console.log(calculate(5, '%', 2));