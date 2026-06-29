let a =30 , b= 20;
// Multi 
console.log("Multiplication of a and b is: " + (a * b) );
//Template literal 
console.log(`Multiplication of a and b is: ${a * b}`);
// Division
console.log("Division of a and b is: " + (a / b));
// Add
console.log("Addition of a and b is: " + (a + b));
// Subtraction
console.log("Subtraction of a and b is: " + (a - b));
// Modulus / Remainder
console.log("Modulus of a and b is: " + (a % b));
// Power // exponential 
console.log("Power of a and b is: " +(a**b) );
// increment increase by 1 
// post increment 
console.log(`line number 1 ouput ${a++}`);
// pre increment 
console.log(`line number 2 ouput ${++a}`); //  32
console.log(`line number 3 ouput ${++a}`); //  31
console.log(`line number 4 ouput ${++a}`); //  32
console.log(`line number 5 ouput ${a++}`); // 32 + 1 =33 
console.log(`line number 6 ouput ${++a}`); // 33 +1 = 34
console.log(`line number 7 ouput ${a++}`); // 34 + 1
console.log(`line number 8 ouput ${a}`); //  34+1 
// decrement decrease by 1 
// pre dec
console.log(`line number 10 ouput ${--b}`); // 20 -1 = 19
// post dec
console.log(`line number 11 ouput ${b--}`); // 19 -1 = 18

console.log(`line number 12 ouput ${b}`); // 18

let c = 45;
c += 5;// c = 45 +  5
console.log(`c value  ${c}`); // 50
c -=30; // c = 50 - 30
console.log(`c value  ${c}`);