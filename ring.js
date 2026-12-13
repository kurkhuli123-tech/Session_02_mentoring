const firstName = "Daji";
const lastNmae = "Kurkhuli";
const birthDay = 14;
const birthMonth = "December";
const birthYear = 1988;
let currentYear = 2026;
let age = 37;
let workPlace = "Bank";
let monthlySalary = 6000;
let monthlyBonus = 4000;
const months = 12;
const currency = "USD";
let unnualBonus = monthlyBonus * months;
let unnualSalary = monthlySalary * months;
let unnualIncome = unnualBonus + unnualSalary;
console.log(typeof firstName);
console.log(typeof lastNmae);
console.log(typeof birthDay);
console.log(age >= 40);
console.log("EMPLOYEE PROFILE");

console.log(`First Name: ${firstName} 
Last Name: ${lastNmae} 
Data of Birth ${birthDay} / ${birthMonth} / ${birthYear}
Age: ${age} 
Current Year: ${currentYear}
Workplace: ${workPlace}
FINANCIAL INFORMATION
Currency: ${currency}
Salary: ${monthlySalary}
Bonus: ${monthlyBonus}
Unnual Bonus: ${unnualBonus}
Annual Salary: ${unnualSalary}
Annual Income: ${unnualIncome} ${currency}`);
age = currentYear - birthYear - 1;
console.log(age);
