// function checkPrime(){
//     let num=parseInt(prompt("enter a number"));
//     let isPrime=1;

//     if(num<=1){
//         isPrime=0;
//     }else{
//         for(let i=2;i<num/2;i++){
//             if(num%i===0){
//                 isPrime=0;
//                 break;
//             }
//         }
//     }

//     if(isPrime){
//         console.log(num+" is a prime number");

//     }else{
//         console.log(num+" is Not a prime number");
//     }
// }
// checkPrime();

// function isPrime(num) {
//   if (num <= 1) return false;

//   for (let i = 2; i <= num / 2; i++) {
//     if (num % i === 0) return false;
//   }

//   return true;
// }

// // Ask user for number of elements
// let n = parseInt(prompt("Enter the number of elements in the array:"));

// // Get elements input
// let input = prompt(`Enter ${n} elements separated by spaces:`);

// // Convert input string to array of numbers
// let arr = input.split(" ").map(Number);

// console.log("Prime numbers in the array are:");

// for (let i = 0; i < n; i++) {

//   if (isPrime(arr[i])) {
//     console.log(arr[i] + " ");
//   }
// }

function isPrime(num){
    if(num<=1) return false;
    
    for(let i=2;i<=num/2;i++){
        if(num%i===0) return false;

    }
    return true;
}

let n=parseInt(prompt("entet the number of elements in the array"));

let input=prompt(`enter ${n} elements sepparated by spaces:`);

let arr=input.split(" ").map(Number);

console.log("prime numbers in the aray are:");
for(let i=0;i<n;i++){
    if(isPrime(arr[i])){
        console.log(arr[i]+" ");
    }
}