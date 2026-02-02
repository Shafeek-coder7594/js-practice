// function average(a,b){
//     console.log(a,b);
//     const avg=(a+b)/2;
//     return avg;
    
// }
// const avg=average(3,4);
// console.log(avg);
// //if we dont pass any arguments to the function when calling. it will take the values of a and b as "undefined" and the result wil be "NaN"
// const avg1=average();
// console.log(avg1);


//if we initialize the arguments with any number it will take that number as arguments and perform the operation but if we pass an argument it will replace the number take the argument
// function average(a=1,b=0){
//     console.log(a,b);
//     const avg=(a+b)/2;
//     return avg;
    
// }
// const avg=average();
// console.log(avg);
// //but if we give an arguments it will replace the initial value
// const avg1=average(3,4);
// console.log(avg1);


//we can initialize a function argument with another function
// function average(a=getDefault(),b=0){
//     console.log(a,b);
//     const avg=(a+b)/2;
//     return avg;
    
// }
// function getDefault(){
//     return 100;
// }
// const avg=average();
// console.log(avg);

//we can also connect the two arguments like this b=a or b=a+100 etc

function average(a,b=a+100){
    console.log(a,b);
    const avg=(a+b)/2;
    return avg;
    
}
const avg=average(2);//but we can only initialize like this in the right hand argument not ht left argument because 'a' is defined here but if a is not given or initialized it will show error
console.log(avg);

