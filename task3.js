/*🟢 Task 1 — Employee Eligibility
Use prompt() to get:
Employee name
Age
Experience
Salary
Rules:
Age >= 21
Experience >= 1 year
Salary >= 20,000
If all are true, print:
Employee is eligible
Otherwise, print the exact reason why they are not eligible.
Topics: variables, prompt, comparison, logical operators, if-else.
*/
let empName = prompt("Enter your Name:");
let empAge = Number(prompt("Enter your Age:"));
let empExp = Number(prompt("Enter your Experience in years:"));
let empSalary = Number(prompt("Enter your Salary:"));

if (empAge >= 21) {
  if (empExp >= 1) {
    if (empSalary >= 20000) {
      alert("Employee is eligible");
    } else {
      alert("Employee is not eligible: Salary must be ₹20,000 or above");
    }
  } else {
    alert("Employee is not eligible: Experience must be at least 1 year");
  }
} else {
  alert("Employee is not eligible: Age must be 21 or above");
}
/*
🟢 Task 2 — ATM Withdrawal
Create an ATM program.
Current balance = 10000
Ask the user:
Enter withdrawal amount:
Rules:
Amount must be greater than 0
Amount must be <= balance
Withdrawal amount should be a multiple of 100
Example:
Balance: ₹10000
Withdraw: ₹2500

Output:
Withdrawal successful
Remaining balance: ₹7500
Topics: operators, if-else, logical operators.
*/
let balance = 10000;

let withdrawAmount = Number(prompt("Enter withdrawal amount: "));

if (withdrawAmount <= 0) {
    alert("Invalid withdrawal amount. Please enter an amount greater than 0.");
} 
else if (withdrawAmount > balance) {
    alert("Insufficient funds. Please enter a lower withdrawal amount.");
} 
else if (withdrawAmount % 100 !== 0) {
    alert("Invalid withdrawal amount. Please enter an amount that is a multiple of 100.");
} 
else {
    balance -= withdrawAmount;
    alert(`Withdrawal successful
Remaining balance: ₹${balance}`);
}

/*
🟡 Task 3 — Login System with 3 Attempts
Create:
correctUsername = "admin"
correctPassword = "12345"
Ask the user for username and password.
Give the user maximum 3 attempts.
Example:
Attempt 1 → wrong
Attempt 2 → wrong
Attempt 3 → correct

Output:
Login successful
If all 3 attempts fail:
Account locked
Topics: while, if-else, break, variables. Your notes already use a similar OTP-attempt pattern.
*/
let correctUsername = "Rithvik";
let correctPassword = "9393";
let attempts = 3;

while (attempts > 0) {
    let username = prompt("Username:");
    let password = prompt("Password:");

    if (correctUsername === username && correctPassword === password) {
        alert("Login successful");
        break;
    } else {
        attempts--;

        if (attempts > 0) {
            alert(`Invalid credentials. You have ${attempts} attempts left.`);
        } else {
            alert("Account locked");
        }
    }
}
/*🟡 Task 4 — Student Grade System
Ask for marks of 5 subjects.
Calculate:
Total
Average
Grade
Rules:
90-100 → A
80-89  → B
70-79  → C
60-69  → D
Below 60 → F
Example:
Math = 80
English = 75
Science = 90
Social = 85
Computer = 95

Total = 425
Average = 85
Grade = B
Topics: variables, arithmetic operators, conditions.
*/
let mathMarks = Number(prompt("Enter Math marks:"));
let englishMarks = Number(prompt("Enter English marks:"));
let scienceMarks = Number(prompt("Enter Science marks:"));
let socialMarks = Number(prompt("Enter Social marks:"));
let computerMarks = Number(prompt("Enter Computer marks:"));

let total = mathMarks + englishMarks + scienceMarks + socialMarks + computerMarks;
let average = total / 5;

let grade;

if (average >= 90) {
    grade = "A";
} else if (average >= 80) {
    grade = "B";
} else if (average >= 70) {
    grade = "C";
} else if (average >= 60) {
    grade = "D";
} else {
    grade = "F";
}

alert(`Total: ${total}`);
alert(`Average: ${average}`);
alert(`Grade: ${grade}`);

/*
🟡 Task 5 — Number Pattern
Using a for loop:
1
2
3
4
5
Then create:
5
4
3
2
1
Then:
1 2 3 4 5
Challenge: Do each one using a different loop.
*/
let i = 1

do {
  console.log(i)
  i++
} while (i <= 5)

let j = 5

while (j >= 1) {
  console.log(j)
  j--
}

let result = ''

for (let i = 1; i <= 5; i++) {
  result = result + i + ' '
}
console.log(result)

/*
🟠 Task 6 — Shopping Cart
Create an array:
let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
Create prices:
let prices = [50000, 1000, 2000, 15000];
Using a loop, display:
Laptop - ₹50000
Mouse - ₹1000
Keyboard - ₹2000
Monitor - ₹15000
Then calculate:
Total = ₹68000
Topics: arrays, loops, arithmetic.
*/
let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
let prices = [50000, 1000, 2000, 15000];
let total1 = 0;

for (let i = 0; i < products.length; i++) {
  console.log(`${products[i]} - ₹${prices[i]}`);
  total1 += prices[i];
}

console.log(`Total = ₹${total1}`);

/*
🟠 Task 7 — Employee Object
Create:
let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Software Engineer",
    salary: 45000
};
Using for...in, print:
name : Arun
empId : STK-101
role : Software Engineer
salary : 45000
Then create a function:
calculateBonus()
If salary >= 40000:
Bonus = 5000
Otherwise:
Bonus = 3000
Your notes cover objects and for...in.
*/
let employee = {
  name: "Arun",
  empId: "STK-101",
  role: "Software Engineer",
  salary: 30000
};

for (let key in employee) {
  console.log(key + " : " + employee[key]);
}
function calculateBonus() {
  if (employee.salary >= 40000) {
    console.log("Bonus = 5000");
  } else {
    console.log("Bonuse = 3000");
  }
}

calculateBonus();

/*
🔴 Task 8 — Bank Account Functions
Create these functions:
deposit()
withdraw()
checkBalance()
Starting balance:
₹10,000
Example:
deposit(5000)
withdraw(2000)
checkBalance()
Expected:
Deposited: ₹5000
Withdrawn: ₹2000
Current Balance: ₹13000
Challenge: Don't use global variables unnecessarily. Pass values through parameters and return results. This practices the parameter/argument/return concepts in your notes.
*/
function deposit(balance1, amount) {
    return balance1 + amount;
}

function withdraw(balance1, amount) {
    return balance1 - amount;
}

function checkBalance(balance1) {
    return balance1;
}

let balance1 = 10000;

balance1 = deposit(balance1, 5000);
console.log("Deposited: ₹5000");

balance1 = withdraw(balance1, 2000);
console.log("Withdrawn: ₹2000");

console.log("Current Balance: ₹" + checkBalance(balance1));

/*
🔴 Task 9 — Callback Calculator
Create:
add()
sub()
mul()
div()
Then create a higher-order function:
calculate(callback, a, b)
Example:
calculate(add, 20, 10);
calculate(sub, 20, 10);
calculate(mul, 20, 10);
calculate(div, 20, 10);
Expected:
30
10
200
2
This directly practices the callback/higher-order-function concept from your notes.
*/
function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    return a / b;
}

function calculate(callback, a, b) {
    return callback(a, b);
}

console.log(calculate(add, 20, 10));
console.log(calculate(sub, 20, 10));
console.log(calculate(mul, 20, 10));
console.log(calculate(div, 20, 10));