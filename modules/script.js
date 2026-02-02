////modules are used to slove the problem of global scope so when we write a js file as modules its global avriables and functions and variables cannot be acessed in other file 
//but if we wan't to call a function from one js file to another js we can use import and export in modules
//export will export a function or variable from js file 
//any other js file can import the function using import
// console.log("script");

// export function addArray(arr){
//     return arr.reduce((total,item)=>total+item,0);
// }


//there is default functions which can be imported wand imported with any name
//there should only be one default exporting 
// export default function handChange(){
//     return "input value";
// }


//there is a way to export all the functions in a file that is using *

//  const myStr="debug";
//  const myFun=()=>{
//     return 10;
//  }
//  export{myStr,myFun};

// export default function handChange(){
//     return "input value";
// }


//use of + 
// const myString="10";
// console.log(typeof myString);//this will show string data type
// const converInt=+myString;
// console.log(typeof converInt);//using + we can covert the string data type to number 


//use of |0
// const myString="10";
// console.log(typeof myString);//this will show string data type
// const converInt=myString |0;
// console.log(typeof converInt);//using |0 in the place 0 we can give any number we can covert the string data type to number 


//Nullish coalescing 
//this object is for all code for nullish coalescing below
// const myObj={
//     id:0,
//     name:"",
//     bool:false,
// };

// const newObj=myObj.id || 15;
// console.log(newObj);//this will print 15 instead of zero because this 15 is given to print if there is no value in id but it has zero this property is called truthy and falsy values

// const newObj2=myObj.name || 15;
// console.log(newObj2);//this will also print 15

// const newObj3=myObj.bool || 15;
// console.log(newObj3);//this will also print even though thre is a value false but if give 'true' here it will print true so this is a hassle 

//to overcome the above scenario nullish coalescing was introduced

// const newObj=myObj.id ?? 15;
// console.log(newObj);//now this will print zero

// const newObj2=myObj.name ?? 15;//this will print nothing
// console.log(newObj2);

// const newObj3=myObj.bool ?? 15;
// console.log(newObj3);//this will print false


//self invoking functions
//this was used to control scpoe earlier before modules 


//different syntaxes for import and export

//1) named export
// export const options={
//     version:"1.1",
//     author:"code malayalam",
// }

//another way of named export
// const options={
//     version:"1.1",
//     author:"code malayalam",
// }
// const options2={
//     version:"1.2",
//     author:"code malayalam 3",
// }
// export{
//     options as LibraryName,
//     options2
// };

//imported function is exported
// export{addArray} from "./script1.js";