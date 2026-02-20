// even or odd
var a=4;
var b=1;
if(a%2==0){
    console.log("even");
}
else{
    console.log("odd");
}

//palindrome
let num = 121;
let temp = num;
let reverse = 0;

while (num > 0) {
    let digit = num % 10;        
    reverse = reverse * 10 + digit;
    num = (num - digit) / 10;    
}

if (reverse === temp) {
    console.log("Palindrome number");
} else {
    console.log("Not a palindrome");
}

//prime or not
let num1 = 7;
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num1; i++) {
        if (num1noo % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log("Prime number");
} else {
    console.log("Not a prime number");
}

//only even num
console.log("Even Numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//only odd numbers
console.log("Odd Numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}
