// spread operators
// const globalPlayer={
//     id:0,
//     name:"bot",
//     powerLevel:100,
// };
// const player1=globalPlayer;
// player1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);
//to change the value of elements in the object player1 without changing the value of elements of globalPlayer we use spread operator

//this is how we use spread operator we replace const player1=globalPlayer; with the below
// const globalPlayer={
//     id:0,
//     name:"bot",
//     powerLevel:100,
// };
// const player1={...globalPlayer};
// player1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);//now gloplayer powerlevel did not change

//another method
// const globalPlayer={
//     id:0,
//     name:"bot",
//     powerLevel:100,
// };
// const player1=Object.assign({},globalPlayer);
// player1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);


//spread operator using array 

// const globalPlayer=["rahul","ajay","john"];
// const globalPlayer2=["ramu","raju","sindu"];
// //using concat to merge this arrays
// const player1=globalPlayer.concat(globalPlayer2);
// console.log(player1);

//now using spread operator
// const globalPlayer=["rahul","ajay","john"];
// const globalPlayer2=["ramu","raju","sindu"];
//using spread operator to merge this arrays
// const player1=[...globalPlayer,...globalPlayer2];
// console.log(player1);
// // //to push data instead of array
// // const player1=[...globalPlayer,"test"];
// // console.log(player1);


//rest operator

//this is array destructuring
//in arrays
// const globalPlayer=["rahul","ajay","john"];
// const [first,second,third]=globalPlayer;
// console.log(first);//so we can acess each index element with the words first,second,third
//in the globalplayer we have no value in the fourth but if we call it in the destructuring and give fourth=false then it will automatically print false if there is a value in the fourth index position of globalplayer then it will print that otherwise it print false const [first,second,third,fourth=false]=globalPlayer; this is also same in the object also

//this is object destructuring
// const globalPlayer={
//     id:0,
//     name:"ajay",
//     age:20,
// };
// // const{name,id,age}=globalPlayer;
// // console.log(id,age);//we can acess each key value using name id and age if we only want name we just type name in the console.log

// //rest operation
// const {id,...rest}=globalPlayer;
// console.log(id);
// console.log(rest);//we can call id individually and rest as object with rest operator

//using rest operator we can pass values one by one to the function test
// function test(...total){
//     console.log(total);
//     const a=total.reduce((sum,current)=>sum+current,0);
//     console.log(a);    
// }
// const a=[11,44,64,22,66,3,100];
// test(...a);


//arrow function

// const myFunc=()=>{
//     console.log("running")
// }
// myFunc();

//easier way
// const myFunc=value=>value+5;
// console.log(myFunc(5));//this is only possible because the function only has one line of code and we remove the brackets of argument because it has only one argument

//this is another arrow function 
// const fn3=(val)=>{
//     console.log("hello njan=",val);
//     return 19;
// }
// fn3(5);

//if we want to print the return value of arrow function
// const fn=function(a,b){
//     return a*b;
// }
// console.log(fn(3,2));

// //to return an object in arrow function using one line is
// const fn2=()=>({
//     a:1,
//     b:2,
// });
// const val=fn2();
// console.log(val);

// //or we can use multiple lines
// const fn1=()=>{
//     return{
//         a:3,
//         b:5
//     };
// };
// const val1=fn1();
// console.log(val1);



//for each

// const globalPlayer=[
//     {
//         id:0,
//         name:"ajay",
//         age:20,
//     },
//     {
//         id:1,
//         name:"rahul",
//         age:25,
//     },
//     {
//         id:2,
//         name:"john",
//         age:23,
//     },
// ];
//this is using for loop
// for(let i=0;i<globalPlayer.length;i++){
//     console.log(globalPlayer[i]);//if we want name age or id specifically type console.log(globalPlayer[i].name);
// }

// //now using for each
// globalPlayer.forEach((value,index,array)=>console.log(value));//if we want name age or id specifically type console.log(value.name); and we can give data or any other instead of value


//map method

// const globalPlayer=[
//     {
//         id:0,
//         name:"ajay",
//         age:20,
//     },
//     {
//         id:1,
//         name:"rahul",
//         age:25,
//     },
//     {
//         id:2,
//         name:"john",
//         age:23,
//     },
// ];
//using for loop
// const newArray=[];
// for(let i=0;i<globalPlayer.length;i++){
//     newArray.push(globalPlayer[i]);//if we want name age or id specifically type newArray.push(globalPlayer[i].name);
// }
// console.log(newArray);

//using map method
// const newArray=globalPlayer.map(value=>value);//if we want name age or id specifically type (value=>value.name); and we can give data or any other instead of value
// console.log(newArray);


//filter method

// const globalPlayer=[
//     {
//         id:1,
//         name:"ajay",
//         age:20,
//     },
//     {
//         id:1,
//         name:"rahul",
//         age:25,
//     },
//     {
//         id:2,
//         name:"john",
//         age:20,
//     },
// ];

//this is simplified version
// const newArray=globalPlayer.filter((value)=>value.age===20);// this will select the objects with the age =20 we can set it for name and id
// console.log(newArray);

//this is original version
// const newArray=globalPlayer.filter((value)=>{
//     if(value.age===20){
//         return true;
//     }
// });
// console.log(newArray);

////for multiple elments to be adedd to the condition use this
//// const newArray=globalPlayer.filter((value)=>value.age===20 && value.id==1);//we can multiple codition by adding && to this statement
//// console.log(newArray);


// reduce method

// const numberArray=[15,10,20,5,50,66,88];

//using for loop to add the elements of the array
//let total=0;
// for(let i=0;i<numberArray.length;i++){
//     total+=numberArray[i];
// }
// console.log(total);

////using reduce method
//// const newArray=numberArray.reduce((total,value)=>total+value,0);
//// console.log(newArray);


//find method

// const globalPlayer=[
//     {
//         id:1,
//         name:"ajay",
//         age:20,
//     },
//     {
//         id:1,
//         name:"rahul",
//         age:25,
//     },
//     {
//         id:2,
//         name:"john",
//         age:20,
//     },
// ];
// const newObj=globalPlayer.find((value)=>value.age===25);//with we can select and print a particular object from the main object we can also give name or id using &&
// console.log(newObj);


//sort method

//this sort method is more precise and reliable than the sort method used before
// const numberArray=[15,10,20,5,50,66,88];
// const sortNumber=numberArray.sort((a,b)=>a-b);// we can use b-a for descending order
// console.log(numberArray);

// flat function

//for small nested arrays
// const numberArray=[15,10,[20,5]];
// console.log(numberArray.flat());

//but for big nested we have to change the a little bit
// const numberArray=[15,10,[20,5],50,[66,88,[50,60,[88,99]]]];
// console.log(numberArray.flat(Infinity));


//chaining

const globalPlayer={
        id:1,
        name:"ajay",
        age:20,
        companys:{
            comp_name:"google",
        }
}
console.log(globalPlayer);

// if(globalPlayer&&globalPlayer.company&&globalPlayer.company.comp_name){
//     console.log(globalPlayer.company.comp_name);
// } //this is to check whether the object comp_name exist inside object but it is tedious to write this long code so we use chaining

//chaining
// if(globalPlayer?.company?.comp_name){
//     console.log(globalPlayer.company.comp_name);
// }//by using chining we reduced the entire code to this size

//chaing with other high order functions
// const numberArray=[15,10,20,5,50,66,88];
// const newArray=numberArray
//     .map((value)=>value)
//     .filter((data)=>data>15)
//     .sort((a,b)=>a-b)
//     .reduce((total,value)=>total+value,0)
//     ;//we can enter many high order functions on the same line using chaining like this
// console.log(newArray);


//dom selectors

//document.getElementsByClassName("header1")[0].innerHTML="Debug Media";

//query selector
//document.querySelector("#header").style.color="red";//for class instead of #header use .header

//query selector all
// document.querySelectorAll(".header")[0].style.color="red";// we can select multiple classes with query selector all but you have to put it in a loop

//query selector all for multiple elements
// const header = document.querySelectorAll(".header");
// header.forEach((el) => ( el.style.color = "red"));
const name=20;
console.log(name+5);