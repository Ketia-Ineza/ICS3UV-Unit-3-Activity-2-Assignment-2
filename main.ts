// Program to convert cents to dollars and cents

// Input: number of cents
const totalCents: number = 324; 

// Calculate dollars and remaining cents
const dollars: number = Math.floor(totalCents / 100);
const cents: number = totalCents % 100;

// Display result
console.log(`Input the cents please:`);
console.log(totalCents);
console.log(`That is ${dollars} dollars and ${cents} cents`);