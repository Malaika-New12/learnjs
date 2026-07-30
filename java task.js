 firstName = "Ali";
 age = 20;

console.log("Hi, I am " + firstName + " and I am " + age + " years old");
 a = 10;
 b = 5;

console.log("Sum:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
 num = 8;

if (num % 2 == 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
 x = 10;
 y = 20;
 z = 15;

if (x > y && x > z) {
    console.log("Largest number is " + x);
}
else if (y > x && y > z) {
    console.log("Largest number is " + y);
}
else {
    console.log("Largest number is " + z);
}
for ( i = 1; i <= 10; i++) {
    console.log(i);
}
for ( i = 2; i <= 10; i += 2) {
    console.log(i);
}
 fruits = ["apple", "banana", "mango"];

fruits.push("orange");   
fruits.shift();          

console.log(fruits);
console.log(fruits.length);
 text = "hello";

 reverse = text.split("").reverse().join("");

console.log(reverse);
 

function getGrade(marks) {
    if (marks >= 90)
        console.log("A");
    else if (marks >= 80)
        console.log("B");
    else if (marks >= 70)
        console.log("C");
    else
        console.log("F");
}

getGrade(95);
getGrade(85);
getGrade(75);
getGrade(60);
 student = {
    name: "Ayesha",
    rollNo: 12,
    subjects: ["Math", "CS"]
};

console.log(student.name + " studies " + student.subjects[0] + " and " + student.subjects[1]);
