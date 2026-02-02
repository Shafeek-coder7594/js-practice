//function declaration and calling
// function myFunc(){
//     let a=5;
//     console.log(a);
// }


//function with return value
// function myFunc2(){
//     let a=10;
//     let b=5;
//     let c=a+b;
//     return c;
// }
// myFunc();
// console.log(myFunc2());//function with return value must be called in this form


//function with argument
// function myfunc(z){
//     let a=5;
//     let b=z;
//     let c=a+b;
//     return c;
// }
// console.log(myfunc(20));


//arrow function- this can be used write functions more easily
// myfunc=(c)=>{
//     return c;
// }
// console.log(myfunc(10));

//if there no operations but only the 'c' value then we can use this 
// myfunc=c=>c;
// console.log(myfunc(29));


//to create an alert messge block when we refresh the page alert window will come
// alert("blocked");


//objects

// let firstName="john";
// let lastName='Doe';
// let user={
//     firstName:'john',
//     lastName:'Doe'
// };
// console.log(user.firstName);
// console.log(user);

//array
// let myArray=[1,2,3];
// console.log(myArray)// number array

// let myArray=["test1","test2"];
// console.log(myArray[0]);// this will display a specific element at the index given


// methods

let a="Debug m m";
// console.log(a.length);// for displaying the length of the string or array

// console.log(a.indexOf('m'));//this will show the index of 'm' or if we give the word 'debug' it will show '0' so this gives that element does exist in the string '-1' if it does'nt
// console.log(a.lastIndexOf('m'));//this shows the last index position of the elment if the element is repeated it will show the last index position of the repeated element
// console.log(a.search('m'));// this has similar functio as index of but it is used less
// console.log(a.includes('Debug'));// this will give true or flase depending whether the elments exist in the string
// let b=a.slice(0,5);
// console.log(b);// this will display elements from the string from 0 to 5 index position

let b=a.slice(7);
console.log(b);// this will display the element at the index given in this example it is '7' it display 'm'

//type conversion

// let a='15';
// let b=10;
// console.log(typeof parseInt(a));// this converts string to number data type
// console.log(typeof b.toString());// this will convert number to string data type


//array methods

//let myArray=["a","b","c"];
// myArray[0]="z";// this will replace the the value at 0 index position to 'z' 
// console.log(myArray);

//add new elemnt to the last of the array
// myArray.push('D');
// console.log(myArray);

//remove an element from the last of the array
// myArray.pop();
// console.log(myArray);

//splice method
// myArray.splice(0,2);
// console.log(myArray);

// myArray.splice(2,1);
// console.log(myArray);

// to add elements to array using splice
// myArray.splice(2,0,"d","e");
// console.log(myArray);

//to save new array using splice
// let newArray=myArray.splice(1);
// console.log(newArray);

//to sort an array
// let myArray=["c","b","a"];
// myArray.sort();
// console.log(myArray);

//reverse sorting an array
// let myArray=["a","b","c"];
// myArray.reverse();
// console.log(myArray);


//object methods

// let myObj={
//     firstName:"john",
//     lastName:"doe"
// };
// console.log(myObj);

//to edit an element
// myObj.firstName="jacob";
// console.log(myObj);

//to delete an element
// delete myObj.firstName;
// console.log(myObj);

//if statement
// let johnAge=45;
// if(johnAge==45){
//     console.log("you are old");
// }
// else{
//     console.log("you are young");
// }

//if else if statement
// let johnAge=25;
// if(johnAge==45){
//     console.log("you are old");
// }
// else if(johnAge<=30 && johnAge>=20){
//     console.log("you are becoming old");
// }
// else{
//     console.log("you are young");
// }

//switch stement
// let fruits="apple";
// switch(fruits){
//     case "apple":
//         console.log("i brought apple");
//         break;
//     case "banana":
//         console.log("i bought banana");
//         break;
//     default:
//         console.log("i bought nothing");
//         break;
    
// }


//loops

//for loop
// let count=10;
// for(let i=0;i<=10;i++){
//     console.log(i);
// }

//while loop
// count=0;
// while(count<10){
//     console.log(count);
//     count++;
// }

//do while loop
// do{
//     console.log(count);
//     count++;
// }while(count<=10);


//use of loop in array
//  let myArray=["john","jacob","doe"];
// for(let i=0;i<myArray.length;i++){
//     document.write(myArray[i] +"<br>");
// }

//another method
// for(let x of myArray){
//     document.write(x+"<br>");
// }

//use of loops in objects
// let myObj={
//     firstName:"john",
//     lastName:"doe",
//     age:45
// };
// for(let x in myObj){
//     document.write(myObj[x] +"<br>");
// }


// events- onclick event
function onAlert(){
    alert("you have clicked the button");
}

//another method
// let btn=document.getElementById('btn');
// addEventListener('click',function(){
//     alert("clicked");
// })

//you can write the above code like this
// let btn=document.getElementById('btn');
// addEventListener("click",myFunc);
// function myFunc(){
//     alert("clicked");
// }