// console.log("hey");


//self invoking fuction
// let user={
//     firstName:"john",
//     lastName:"Doe"
// };
// console.log(user.firstName);

// let myArray=["user","john"];
// console.log(myArray[0]);

// let a="debug mg";
// console.log(a.length);
// console.log(a.indexOf('m'));//index always starts from 0

// console.log(a.lastIndexOf('g'));

// console.log(a.search('m'));

// console.log(a.includes('debug'));

// let b=a.slice(0,2);
// console.log(b);
// let c=a.slice(-3);
// console.log(c);


//parse int
// let a='3';
// console.log(typeof parseInt(a));

//to string
// let a=3;
// console.log(typeof toString(a));

// //array methods
// let myArray=['A','B','C'];
// myArray[0]='z';
// console.log(myArray);

//push method
// myArray.push('D');
// console.log(myArray);

//pop method
// myArray.pop();
// console.log(myArray);

//ushift method same as push method but it adds values at the front of the array not at the end
// myArray.unshift('D');
// console.log(myArray);

//shift same as pop but it removes value from the front
// myArray.shift();
// console.log(myArray);


// console.log(myArray.length);


// myArray.splice(1,2);
// console.log(myArray);

//to add elements to the array using splice
// myArray.splice(2,0,"D","E");
// console.log(myArray);//this will add elements at the position 2

//slice
// let newArray=myArray.slice(1);
// console.log(newArray);


//sort
// myArray.sort();
// console.log(myArray);

//reverse
// myArray.reverse();
// console.log(myArray);



//objects operations
// let myObj={
//     firstName:"John",
//     lastName:"Doe"
// };

//to change the value of a inside an ocject
// myObj.firstName="Jacob";
// console.log(myObj);

//delete
// delete myObj.lastName;
// console.log(myObj);

// let myArray=["John","Doe","Jacob"];
// for(let i=0;i<myArray.length;i++){
//     document.write(myArray[i]+"<br>");//to write it directly in the document

// }

// let myObj={
//     firstName:"John",
//     lastName:"Doe",
//     age:45
// };
// for(let x in myObj){
//     document.write(myObj[x]+"<br>");
// }


// function onAlert(){
//     alert("you have clicked the button");
//     console.log("clicked");
// }


// let btn=document.getElementById("btn");
// addEventListener("click",function(){
//     alert("Clicked");
// });



//advanced concepts

// const globalPlayer={
//     id:0,
//     name:"Bot",
//     powerLevel:100,
// };

// const player1=globalPlayer;
// palyer1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);//when we change the value in global player will affect the palyer1

//spread operator

// const player1={...globalPlayer};
// player1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);

//using object.assign
// player1=Object.assign({},globalPlayer);
// player1.powerLevel=50;
// console.log(player1);
// console.log(globalPlayer);


//concatenate two arrays using spread operator

// const globalPlayer=["Rahul","ajay","John"];
// const globalPlayer1=["Ramu","Raju","Sandra"];
// const player1=[...globalPlayer,...globalPlayer1];
// console.log(player1);


//pushing a new elements to the array using spread operator
// const globalPlayer=["Rahul","ajay","John"];
// const player1=[...globalPlayer,"Test1"];
// console.log(player1);


//de structuring
// const globalPlayer=["Rahul","ajay","John"];
// const[first,second,third]=globalPlayer;
// console.log(second);

//object de structuring
// const globalPlayer={
//     id:0,
//     name:"Bot",
//     powerLevel:100,
// };
// const {name,id,age}=globalPlayer;
// console.log(name);

//rest operator
// const {id,...rest}=globalPlayer;
// console.log(id);
// console.log(rest);


//arrow fuction
// const myFunc=()=>{
//     console.log("running");
// }
// myFunc();

//for each
// const globalPlayer=[
//     {
//     id:0,
//     name:"Ajay",
//     age:20,
//     },
//     {
//     id:1,
//     name:"Rahul",
//     age:25,
//     },
//     {
//     id:2,
//     name:"John",
//     age:20,
//     },
// ];
// globalPlayer.forEach(function(value,index,array){
//     console.log(value.name);
// });

//for each using arrow function
// globalPlayer.forEach((value,index,array)=>console.log(value));



//map method

// const newArray=globalPlayer.map(value=>value.name);
// console.log(newArray);


//filter method
// const newArray=globalPlayer.filter(value=>value.age===20&&value.id===2);
// console.log(newArray);


//reduce
// const numberArray=[15,10,20,5,50,66,88];
// let total=0;

// const newArray=numberArray.reduce((total,value)=>total+value,0);
// console.log(newArray);


// const globalPlayer=[
//     {
//     id:0,
//     name:"Ajay",
//     age:20,
//     },
//     {
//     id:1,
//     name:"Rahul",
//     age:25,
//     },
//     {
//     id:2,
//     name:"John",
//     age:20,
//     },
// ];

//find
// const newObj=globalPlayer.find((value)=>value.name==="Rahul");
// console.log(newObj);

// const newObj=globalPlayer.find((value)=>value.age===25);
// console.log(newObj);


//the sort method works properly in string but for numbers we have to add some details
// const numberArray=[15,10,20,5,50,66,88];
// const sortedNumber=numberArray.sort((a,b)=>a-b);//for decending we can use b-a
// console.log(sortedNumber);


//ES10

// const numberArray=[15,10,[20,5],50,[66,88,[50,60,[88,99]]]];
// console.log(numberArray.flat(Infinity));//we can use flat() without infinity for small nested arrays



// const globalPlayer={
//     id:0,
//     name:"Ajay",
//     age:20,
//     companys:{
//         comp_name:"Google",
//     },
// };

// //chaining process
// if(globalPlayer?.companys?.comp_name){
//     console.log(globalPlayer.companys.comp_name);
// }


// const numberArray=[15,10,20,5,50,66,88];
// const newArray=numberArray
// .map((value)=>value)
// .filter((data)=>data>15)
// .sort((a,b)=>a-b)
// .reduce((total,value)=>total+value,0);
// console.log(newArray);


//dom selectors

//query selectors
// document.querySelector("#header").innerHTML="Debug media";

// document.querySelectorAll(".header")[0].style.color="red";


//to give the style to all the headers with the same class name
// const header=document.querySelectorAll(".header");
// header.forEach((data)=>(data.style.color="red"));

//spread operator uses

//to make a copy of an object or array
// const obj1={
//     id:0,
//     name:"Ajay",
//     age:20,
//     companys:{
//         comp_name:"Google",
//     },
// };
// const obj2={
//     ...obj1
// };
// console.log(obj1);
// console.log(obj2);

//for an array
// let a=[1,2,3,4];
// let b=[...a];
// console.log(a);
// console.log(b);

//the copy here is a shallow copy so changes in the a will not affect the array b. but object inside an object will have changes according to the parent copy

//spreading array elements using spread operator
// let a=[1,2,3,4];
// let arr=Math.max(...a);
// console.log(arr);

             
//destructuring

// const obj1={
//     id:0,
//     name:"Ajay",
//     age:20,
// };
// const {
//     id,
//     name,
//     age,
//     status=false,//this will be the default value untill a value is given to the status if a valrue is given to the status in the object it will take that value
//     }=obj1;
// console.log(name,status);

              

// //rest parameters
// function test(a,b,...rest){
//     console.log(a,b,rest);
// }
// test(1,2,3,4,5);
// //using rest parameters we can give the remaing values as rest parameters

//passing an array of elements 
// function test(...total){
//     const a=total.reduce((sum,current)=>sum+current,0);
//     console.log(a);
// }
// test(1,2,3,4,5);

// //another way of doing it more efficently
// function test(...total){
//     const a=total.reduce((sum,current)=>sum+current,0);
//     console.log(a);
// }
// const a=[11,44,64,22,66,3,100];
// test(...a);


//parameter destructuring

// function test({name,age}){
//     console.log(name,age);
// }
// const obj1={
//     id:0,
//     name:"Ajay",
//     age:20,
// };
// test(obj1);//we can destructure in the parameter part of the function instead of writing the fuction in the body of the function



//json
// const strObject={
//     id:0,
//     name:"Debug",
//     company:"Google"
// };
// const strJSON=`{
//     "id":0,
//     "name":"Debug",
//     "company":"Google"

// }`;

// const parseJSON=JSON.parse(strJSON);//to convert a json to object

// // const stringJSON=JSON.stringify(strObject);// this will convert an object into a string

// // console.log(strObject);
// console.log(strJSON);
// console.log(parseJSON);



//js modules

// export const myString="Debug";
// export const myFunc=()=>{
//     return 10;
// };

//another way of exporting
// const myString="Debug";
// const myFunc=()=>{
//     return 10;
// };

// // export{myString,myFunc};

// //for exporting as default
// export default function handleChange(){
//     return "Input value";
// }


//higher order fuction

// const data=[10,20,5,30];
// function cal_square(x){
//     return x*x;
// }

// function cal_addByOne(y){
//     return y+1;
// }

// const calculate_Square=function(d,calculate){
//     const output=[];
//     for(let i=0;i<d.length;i++){
//         output.push(calculate(d[i]));
//     }
//     return output;
// }
// console.log(calculate_Square(data,cal_square));
// console.log(calculate_Square(data,cal_addByOne));


//call apply bind

 const getFullName=function(city,profile){
        console.log(`${this.firstName} ${this.lastName} and city is ${city} and profile is ${profile}`);
 }

const employee={
    firstName:"Nisha",
    lastName:"Singla",
}

const customer={
    firstName:"Kamal",
    lastName:"Sharma",
}

// getFullName.apply(customer,["Goa","Artist"]);
// getFullName.apply(employee,["Pune","Developer"]);

// const handler=getFullName.bind(customer);
// handler("Goa","Instructor");
// handler("Delhi","Artist");

// const obj=document.getElementById('btn');
// obj.addEventListener('click',getFullName.bind(customer,'delhi','developer'));


//call back function
// console.log('start');
// function getDataFromApi(callback){
//     setTimeout(()=>{
//         callback("Debug Media");
//     },3000);
// }
// getDataFromApi((value)=>{
//     console.log(value);
// });
// console.log("End");


//promises

// const promise=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         // resolve("success");
//         reject("failed");
//     },3000);
// });

// promise.
// then((response)=>{
//     console.log(response);
// })
// .catch((error)=>{
//     console.log(error);
// });


// function getDataFromApi(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(num);
//         },1000);
//     });
// }
// function getDataFromApi2(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(num);
//         },1000);
//     });
// }
// getDataFromApi(5)
// .then((response)=>{
//     return getDataFromApi2(response+5);
// })
// .then((response)=>{
//     console.log(response);
// });


//types of promises

//all promises

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
//     // reject("api failed");
// });
// const allPromises=Promise.all([promise1,promise2]);
// allPromises.then((res)=>{
//     console.log(res.flat(Infinity));
// }).catch((error)=>{
//     console.log(error);
// });//in these promises all promises should work or resolved if any gets rejected it gets failed


//allsettled

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     // resolve(["React","Angular"]);
//     reject("api failed");
// });
// const allPromises=Promise.allSettled([promise1,promise2]);
// allPromises.then((res)=>{
//     console.log(res);
// }).catch((error)=>{
//     console.log(error);
// });//this shows promises that are fullfilled and which promises are rejected

//any

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
//     // reject("api failed");
// });
// const allPromises=Promise.any([promise1,promise2]);
// allPromises.then((res)=>{
//     console.log(res);
// }).catch((error)=>{
//     console.log(error);
// });//this will return only promises from the resolved promises if the first promise is rejected it goes to the next promises with resolve


//race

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
//     // reject("api failed");
// });
// const allPromises=Promise.race([promise1,promise2]);
// allPromises.then((res)=>{
//     console.log(res);
// }).catch((error)=>{
//     console.log(error);
// });//this will return the first prommise evev if it rejected


//async await is used to write promises more easily
const promise1=new Promise((resolve,reject)=>{
    // resolve(["Javascript","Java"]);
    reject("API failed");
});

// async function fetchData(){
//     const response=await promise1;
//     console.log(response);
// }
// fetchData();
 
// using arrow fuction
// const fetchData= async()=>{
//     const response=await promise1;
//     console.log(response);
// }
// fetchData();

//if we want it to be IIFE
// (async()=>{
//     const response=await promise1;
//     console.log(response);
// })();



const fetchData= async()=>{
    try {
    const response=await promise1;
    console.log(response);
    } catch(error){
        console.log(error);
    }
};
fetchData();