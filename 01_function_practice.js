// Q1
{
    function greet() {
        console.log("Hello, Welcome to JavaScript!");
    }

    greet();
    greet();
    greet();
}
// Q2
{
    function myDetails() {
        console.log("Name: Your Name");
        console.log("Course: MERN Stack");
        console.log("Institute: EyeSkill Creative Academy");
    }

    myDetails();
}
// Q3
{
    function printNumbers() {
        for (let i = 1; i <= 10; i++) {
            console.log(i);
        }
    }

    printNumbers();
}
// Q4
{
    function checkEvenOdd(num) {
        if (num % 2 === 0) {
            console.log("Even Number");
        } else {
            console.log("Odd Number");
        }
    }

    checkEvenOdd(7);
}
// Q5
{
    function greetUser(name) {
        console.log("Hello, " + name + "!");
    }

    greetUser("Arvind");
}
// Q6
{
    function greetUser(name = "Guest") {
        console.log("Hello, " + name + "!");
    }

    greetUser();
    greetUser("Rahul");
}
// Q7
{
    function add(a, b) {
        console.log("Sum = " + (a + b));
    }

    add(10, 20);
}
// Q8
{
    function square(num) {
        console.log("Square = " + (num * num));
    }

    square(6);
}
// Q9
{
    function add(a, b) {
        return a + b;
    }

    let result = add(15, 25);
    console.log(result);
}
// Q10
{
    function greater(a, b) {
        if (a > b) {
            return a;
        } else {
            return b;
        }
    }

    console.log(greater(45, 30));
}
// Q11
{
    function factorial(num) {
        let fact = 1;

        for (let i = 1; i <= num; i++) {
            fact = fact * i;
        }

        return fact;
    }

    console.log(factorial(5));
}
// Q12
{
    function checkEvenOdd(num) {
        if (num % 2 === 0) {
            return "Even";
        } else {
            return "Odd";
        }
    }

    console.log(checkEvenOdd(12));
}


// Q13. Multiply Two Numbers - Function Expression
{
    const multiply = function(a, b) {
        return a * b;
    };

    console.log(multiply(5, 4));
}


// Q14. Calculate Cube
{
    const cube = function(num) {
        return num * num * num;
    };

    console.log(cube(3));
}


// Q15. Calculate Simple Interest
{
    const simpleInterest = function(p, r, t) {
        return (p * r * t) / 100;
    };

    console.log(simpleInterest(5000, 5, 2));
}


// Q16. Subtract Two Numbers - Arrow Function
{
    const subtract = (a, b) => {
        return a - b;
    };

    console.log(subtract(20, 8));
}


// Q17. Calculate Square - Implicit Return
{
    const square = num => num * num;

    console.log(square(9));
}


// Q18. Check Positive or Negative
{
    const checkNumber = num => {
        if (num > 0) {
            return "Positive";
        } else if (num < 0) {
            return "Negative";
        } else {
            return "Zero";
        }
    };

    console.log(checkNumber(-10));
}


// Q19. Maximum of Three Numbers
{
    const maximum = (a, b, c) => {
        if (a >= b && a >= c) {
            return a;
        } else if (b >= a && b >= c) {
            return b;
        } else {
            return c;
        }
    };

    console.log(maximum(10, 25, 15));
}



// Q20. Calculate Square and Cube - Nested Function
{
    function calculate(num) {

        function square() {
            return num * num;
        }

        function cube() {
            return num * num * num;
        }

        console.log("Square = " + square());
        console.log("Cube = " + cube());
    }

    calculate(4);
}


// Q21. Calculate Area - Nested Function
{
    function calculateArea() {

        function rectangleArea(length, width) {
            return length * width;
        }

        function squareArea(side) {
            return side * side;
        }

        console.log("Rectangle Area = " + rectangleArea(10, 5));
        console.log("Square Area = " + squareArea(4));
    }

    calculateArea();
}


// Q22. Check Number Properties
{
    function checkNumber(num) {

        function checkEvenOdd() {
            if (num % 2 === 0) {
                return "Even Number";
            } else {
                return "Odd Number";
            }
        }

        function checkPositiveNegative() {
            if (num > 0) {
                return "Positive Number";
            } else if (num < 0) {
                return "Negative Number";
            } else {
                return "Zero";
            }
        }

        console.log(checkEvenOdd());
        console.log(checkPositiveNegative());
    }

    checkNumber(8);
}


// Q23. Greeting with Callback
{
    function greet(name, callback) {
        console.log("Hello, " + name);
        callback();
    }

    function sayGoodbye() {
        console.log("Goodbye!");
    }

    greet("Arvind", sayGoodbye);
}


// Q24. Calculator with Callback
{
    function calculate(a, b, callback) {
        console.log(callback(a, b));
    }

    function addition(a, b) {
        return "Sum = " + (a + b);
    }

    function subtraction(a, b) {
        return "Difference = " + (a - b);
    }

    function multiplication(a, b) {
        return "Product = " + (a * b);
    }

    calculate(10, 5, addition);
    calculate(10, 5, subtraction);
    calculate(10, 5, multiplication);
}


// Q25. Check Even or Odd with Callback
{
    function checkNumber(num, callback) {
        callback(num);
    }

    function checkEvenOdd(num) {
        if (num % 2 === 0) {
            console.log("Even Number");
        } else {
            console.log("Odd Number");
        }
    }

    checkNumber(7, checkEvenOdd);
}


// Q26. Perform an Operation
{
    function performOperation(a, b, callback) {
        console.log(callback(a, b));
    }

    function greater(a, b) {
        return Math.max(a, b);
    }

    function smaller(a, b) {
        return Math.min(a, b);
    }

    function remainder(a, b) {
        return a % b;
    }

    performOperation(10, 5, greater);
    performOperation(10, 5, smaller);
    performOperation(10, 5, remainder);
}


// Q27. Print a Message Using IIFE
{
    (function() {
        console.log("JavaScript Functions Practice");
    })();
}


// Q28. Calculate Sum Using IIFE
{
    (function(a, b) {
        console.log(a + b);
    })(20, 30);
}


// Q29. Find Factorial Using IIFE
{
    (function(num) {
        let fact = 1;

        for (let i = 1; i <= num; i++) {
            fact = fact * i;
        }

        console.log(fact);
    })(6);
}


// Q30. Prime Number Function
{
    function isPrime(num) {
        if (num <= 1) {
            return false;
        }

        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                return false;
            }
        }

        return true;
    }

    console.log(isPrime(13));
}


// Q31. Armstrong Number
{
    function isArmstrong(num) {
        let original = num;
        let temp = num;
        let digits = String(num).length;
        let sum = 0;

        while (temp > 0) {
            let digit = temp % 10;
            sum = sum + digit ** digits;
            temp = Math.floor(temp / 10);
        }

        return sum === original;
    }

    console.log(isArmstrong(153));
}


// Q32. Palindrome Number
{
    function isPalindrome(num) {
        let original = num;
        let reverse = 0;

        while (num > 0) {
            let digit = num % 10;
            reverse = reverse * 10 + digit;
            num = Math.floor(num / 10);
        }

        return original === reverse;
    }

    console.log(isPalindrome(121));
}


// Q33. Fibonacci Series
{
    function fibonacci(n) {
        let a = 0;
        let b = 1;

        for (let i = 1; i <= n; i++) {
            console.log(a);

            let next = a + b;
            a = b;
            b = next;
        }
    }

    fibonacci(7);
}


// Q34. GCD of Two Numbers
{
    function gcd(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }

        return a;
    }

    console.log(gcd(12, 18));
}


// Q35. LCM of Two Numbers
{
    function gcd(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }

        return a;
    }

    function lcm(a, b) {
        return (a * b) / gcd(a, b);
    }

    console.log(lcm(12, 18));
}


// Q36. Count Digits
{
    function countDigits(num) {
        num = Math.abs(num);

        if (num === 0) {
            return 1;
        }

        let count = 0;

        while (num > 0) {
            num = Math.floor(num / 10);
            count++;
        }

        return count;
    }

    console.log(countDigits(12345));
}


// Q37. Sum of Digits
{
    function sumDigits(num) {
        num = Math.abs(num);
        let sum = 0;

        while (num > 0) {
            let digit = num % 10;
            sum = sum + digit;
            num = Math.floor(num / 10);
        }

        return sum;
    }

    console.log(sumDigits(1234));
}


// Q38. Reverse a Number
{
    function reverseNumber(num) {
        let reverse = 0;

        while (num > 0) {
            let digit = num % 10;
            reverse = reverse * 10 + digit;
            num = Math.floor(num / 10);
        }

        return reverse;
    }

    console.log(reverseNumber(1234));
}


// Q39. Find the Power
{
    function power(base, exponent) {
        let result = 1;

        for (let i = 1; i <= exponent; i++) {
            result = result * base;
        }

        return result;
    }

    console.log(power(2, 5));
}


// Q40. Student Result
{
    function calculateResult(marks) {
        if (marks >= 90) {
            return "A+";
        } else if (marks >= 80) {
            return "A";
        } else if (marks >= 70) {
            return "B";
        } else if (marks >= 60) {
            return "C";
        } else if (marks >= 40) {
            return "D";
        } else {
            return "Fail";
        }
    }

    console.log(calculateResult(85));
}


// Q41. Function Returning Another Function
{
    function outer() {

        function inner() {
            console.log("This is the inner function.");
        }

        return inner;
    }

    let result = outer();
    result();
}


// Q42. Closure Counter
{
    function createCounter() {
        let count = 0;

        return function() {
            count++;
            console.log(count);
        };
    }

    let counter = createCounter();

    counter();
    counter();
    counter();
    counter();
    counter();
}


// Q43. Custom Array Operation
{
    function processArray(arr, callback) {
        for (let i = 0; i < arr.length; i++) {
            callback(arr[i]);
        }
    }

    function square(num) {
        console.log(num * num);
    }

    processArray([2, 3, 4, 5], square);
}


// Q44. Function Composition
{
    function double(num) {
        return num * 2;
    }

    function addFive(num) {
        return num + 5;
    }

    let result = addFive(double(10));

    console.log(result);
}


// Q45. Mini Calculator Using Functions
{
    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        if (b === 0) {
            return "Cannot divide by zero";
        }

        return a / b;
    }

    function calculator(a, b, operation) {
        if (operation === "add") {
            return add(a, b);
        } else if (operation === "subtract") {
            return subtract(a, b);
        } else if (operation === "multiply") {
            return multiply(a, b);
        } else if (operation === "divide") {
            return divide(a, b);
        } else {
            return "Invalid operation";
        }
    }

    console.log(calculator(20, 5, "multiply"));
}


// Q46. Function Overloading Simulation
{
    function calculate() {
        if (arguments.length === 1) {
            return arguments[0] * arguments[0];
        } else if (arguments.length === 2) {
            return arguments[0] + arguments[1];
        } else if (arguments.length === 3) {
            return arguments[0] * arguments[1] * arguments[2];
        } else {
            return "Invalid number of arguments";
        }
    }

    console.log(calculate(5));
    console.log(calculate(10, 20));
    console.log(calculate(2, 3, 4));
}


// Q47. Validate User Input
{
    function validateNumber(num) {
        if (
            typeof num === "number" &&
            !Number.isNaN(num) &&
            num >= 1 &&
            num <= 100
        ) {
            return true;
        } else {
            return false;
        }
    }

    console.log(validateNumber(50));
}


// Q48. Reusable Discount Calculator
{
    function calculateDiscount(price, discount = 10) {
        let discountAmount = (price * discount) / 100;
        let finalPrice = price - discountAmount;

        return finalPrice;
    }

    console.log(calculateDiscount(1000, 20));
}


// Q49. Callback-Based Student Result
{
    function studentResult(name, marks, callback) {
        console.log("Student Name: " + name);
        callback(marks);
    }

    function calculateGrade(marks) {
        if (marks >= 90) {
            console.log("Grade: A+");
        } else if (marks >= 80) {
            console.log("Grade: A");
        } else if (marks >= 70) {
            console.log("Grade: B");
        } else if (marks >= 60) {
            console.log("Grade: C");
        } else if (marks >= 40) {
            console.log("Grade: D");
        } else {
            console.log("Grade: Fail");
        }
    }

    studentResult("Rahul", 85, calculateGrade);
}


// Q50. Create a Function-Based Number Utility
{
    function checkEvenOdd(num) {
        if (num % 2 === 0) {
            return "Even Number";
        } else {
            return "Odd Number";
        }
    }

    function checkPrime(num) {
        if (num <= 1) {
            return "Not Prime Number";
        }

        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                return "Not Prime Number";
            }
        }

        return "Prime Number";
    }

    function factorial(num) {
        let fact = 1;

        for (let i = 1; i <= num; i++) {
            fact = fact * i;
        }

        return fact;
    }

    function reverseNumber(num) {
        let reverse = 0;

        while (num > 0) {
            let digit = num % 10;
            reverse = reverse * 10 + digit;
            num = Math.floor(num / 10);
        }

        return reverse;
    }

    function sumDigits(num) {
        let sum = 0;

        while (num > 0) {
            let digit = num % 10;
            sum = sum + digit;
            num = Math.floor(num / 10);
        }

        return sum;
    }

    function numberUtility(num) {
        console.log(checkEvenOdd(num));
        console.log(checkPrime(num));
        console.log("Factorial = " + factorial(num));
        console.log("Reverse = " + reverseNumber(num));
        console.log("Sum of Digits = " + sumDigits(num));
    }

    numberUtility(5);
}
