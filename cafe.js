const cafeName = "Corner Cafe";
console.log(cafeName + " is open");
let customer = "Nino";
let drink = "Latte";
let cupCount = 1;
const currency = "GEL";
let totalPrice = 6;
let isPaid = false;
console.log("CUSTOMER: " + customer);
console.log("Drinck: " + drink);
let order = cupCount + " x " + drink;
console.log("Order: " + order);
console.log("Paid: " + isPaid);
console.log(typeof customer, typeof cupCount, typeof isPaid);
console.log(`Customer: ${customer}
Order: ${order} 
Total: ${totalPrice}
Paid: ${isPaid}`);
console.log("--- after changes ---");
cupCount = cupCount + 1;
order = cupCount + " x " + drink;
totalPrice = totalPrice + 6;
isPaid = true;
console.log(`Order: ${order}
Total: ${totalPrice} ${currency}
Paid: ${isPaid}`);
let orderLine = `Order: ${cupCount} x ${drink}`;
console.log(orderLine);
let customerPhoneNumber = 599225599;
let tableNumber = "5";
console.log(typeof customerPhoneNumber);
console.log(typeof tableNumber);
