// console.log('script1');
// export function addArray(arr1,arr2){
//     return arr1.concat(arr2);
// }


//this is importing of default function with any name
// import handleIput from "./script.js";
// const value=handleIput();
// console.log(value);


//importing all functions in script to script1 using *
// import * as Utils from "./script.js";
// console.log(Utils.myFun());
//for acessing default functions you have to do it like this
// console.log(Utils.default());


// import
// import{options}from "./script.js";
// const value=options;
// console.log(value);

//import here as library name
// import{
//     LibraryName,
//     options2
// }from "./script.js";
// console.log(LibraryName);

//changing name during import
// import{
//     options2 as flood1
// } from "./script.js";
// const value1=flood1;
// console.log(value1);

//import export
export function addArray(arr){
    return arr.reduce((total,item)=>total+item,0);
}
