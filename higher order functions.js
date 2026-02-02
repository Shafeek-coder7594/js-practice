function x(fn){
    fn();
}
function y(){
    console.log("Hello from y");
}
x(y);
//here x function accept y function as argument so 'x' function is higher order function
//and y function which is an argument of x function is the call back function


// const data=[10,20,5,30];
// const calculate_Square= function(d){
//     const output=[];
//     for(let i=0;i<d.length;i++){
//         output.push(d[i]**2);
//     }
//     return output;
// }

// const calculate_Addone=function(d){
//     const output=[];
//     for(let i=0;i<d.length;i++){
//         output.push(d[i]+1);
//     }
//     return output;
// }
// console.log(calculate_Square(data));//now this will print the square of the elements in the array
// console.log(calculate_Addone(data));//now this will print the addition of the elements in the array with one

//instead of the above big function we can reduce it to like below using higher order functions
// const data=[10,20,5,30];
// function cal_Square(x){
//     return x**2;
// }
// function cal_Addone(y){
//     return y+1;
// }
// const calculate_Square=function(d,calculate){
//     const output=[];
//     for(let i=0;i<d.length;i++){
//         output.push(calculate(d[i]));
//     }
//     return output;
// }
// console.log(calculate_Square(data,cal_Square));//now this will print the square of numbers in the array
// console.log(calculate_Square(data,cal_Addone));//now this will print the numbers in the array added with one
// //by using higher order function we can simplify the big functions like this above
// console.log(data.map(cal_Square));//now this will print the square of numbers in the array using map and map is a higher order function



const data=[10,20,5,30];
function cal_Square(x){
    return x**2;
}
function cal_Addone(y){
    return y+1;
}
Array.prototype.calculate=function(calculate){
    const output=[];
    for(let i=0;i<this.length;i++){
        output.push(calculate(this[i]));
    }
    return output;
}
console.log(data.calculate(cal_Square));
console.log(data.calculate(cal_Addone));
console.log(data.map(cal_Square));//this works exactly like the logic of map function