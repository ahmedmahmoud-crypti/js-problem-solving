// ============ 1st start ==========//
// var name = prompt("What is your name?");
// var age = prompt("How old are you?");
// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
//========== 1st end ========= //

//================================//

//========== 2nd start ==========//
// var egp = Number(prompt("Enter the amount in EGP:"));
// var usdRate = 47.22;
// var eurRate = 54.35;
// var gbpRate = 61.95;
// var usd = Math.round((egp / usdRate) * 100) / 100;
// var eur = Math.round((egp / eurRate) * 100) / 100;
// var gbp = Math.round((egp / gbpRate) * 100) / 100;
// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
//=========== 2nd end =========//

// ====================================== //

//========== 3rd start ==========//
// var num = Number(prompt("Enter a number:"));
// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }
//============= 3rd end ===========//

// ========================================== //

//============= 4th start ==========//
// var hour = 14;
// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }
//============= 4th end =============//

// ================================== //

//============= 5t start ==========//
// var score1 = Number(prompt("Enter score 1:"));
// var score2 = Number(prompt("Enter score 2:"));
// var score3 = Number(prompt("Enter score 3:"));
// var average = (score1 + score2 + score3) / 3;
// var status;
// if (average >= 50) {
//   status = "Pass";
// } else {
//   status = "Fail";
// }
// console.log("Average: " + average + ", Status: " + status);
//============= 5th end ============//

// ================================== //

// ========= 6ix start =========//
// var num1 = Number(prompt("Enter the first number:"));
// var num2 = Number(prompt("Enter the second number:"));
// var operator = prompt("Enter an operator (+, -, *, /):");
// switch (operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;
//     default:
//         console.log("Invalid operator");
// }
//=============== 6ix end =============== //

// ====================================== //

// ============== 7en start ==========//
// var num = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }
// ============== 7en end =============== //

// ================================== //

// ============== 8 start ========== //
// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }
// ============== 8 end ============ // 

// =================================== //

// ============== 9 start ========= //
// var factorial = 1;
// for (var i = 5; i >= 1; i--) {
//     factorial = factorial * i;
// }
// console.log(factorial);
// ============ 9 end ========== //

// =============================== //

// ============ 10 satrt ========= //
// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);
// ============= 10 end ========== //

// =============================== //

// ============= 11 start ========= //
// var num1 = Number(prompt("Enter the first number:"));
// var num2 = Number(prompt("Enter the second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
// ============== 11 end =========== //

// ================================= //

// ============== 12 start ========== //
// var age = Number(prompt("Enter your age:"));
// var ticketAnswer = prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(ticketAnswer === "yes");
// var access;
// if (age >= 18 || hasTicket) {
//     access = true;
// } else {
//     access = false;
// }
// console.log("Access granted: " + access);
// =============== 12 end ============ //

// =================================== //

//================ 13 start ============ //
// var a = Number(prompt("Enter the first number:"));
// var b = Number(prompt("Enter the second number:"));
// var c = Number(prompt("Enter the third number:"));
// var largest;
// if (a >= b) {
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b >= c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }
// console.log("Largest number is: " + largest);
// ================ 13 end ============= //
 
// ===================================== //

// ============== 14 start ============= //
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular;
// var overtime;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }
// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
// =============== 14 end =============== //

// ====================================== //

// ============== 15 start ============== //
// var weight = Number(prompt("Enter your weight in kg:"));
// var height = Number(prompt("Enter your height in meters:"));
// var bmi = weight / (height * height);
// var rounded = Math.round(bmi * 100) / 100;
// var category;
// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + rounded + " - " + category);
// ================= 15 end ================ //

// ========================================= //

// ================= 16 start ============== //
// var amount = Number(prompt("Enter the purchase amount:"));
// var tax = amount * 0.10;
// var discount;
// if (amount > 100) {
//     discount = amount * 0.05;
// } else {
//     discount = 0;
// }
// var final = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);
// ================== 16 end =============== //

// ========================================= //

// ================= 17 start ============== //
// var operation = Number(prompt("Choose an operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// var currentBalance = Number(prompt("Enter your current balance:"));
// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         var withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
//         currentBalance = currentBalance - withdrawAmount;
//         console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//         break;
//     case 3:
//         var depositAmount = Number(prompt("Enter the amount to deposit:"));
//         currentBalance = currentBalance + depositAmount;
//         console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }
// ================== 17 end =============== //

// ========================================= //
 
// ================= 18 start ============== //
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }
// ================= 18 end ================= //

// ========================================== //

// ================= 19 start =============== //
// var rows = Number(prompt("Enter the number of rows:"));
// for (var i = 1; i <= rows; i++) {
//     var line = "";
//     for (var j = 1; j <= i; j++) {
//         line = line + "*";
//     }
//     console.log(line);
// }
// ================ 19 end ================ //

// ======================================== //

// ================ 20 start ============== // 
// var num = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }
// console.log("Sum of digits: " + sum);
// ================ 20 end ================ //
