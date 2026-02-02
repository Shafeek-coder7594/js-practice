const user={
    firstName:'riya',
    lastName:'sharma',
    //age:25,
    address:{
        city:'delhi',
        country:'india'
    }
};
// const {firstName,lastName}=user;
// console.log(firstName);
// console.log(lastName);//this is object destructuring

//aliasing
// const{firstName:fname}=user;
// console.log(fname);//using aliasing we can assign a new name tothe object property

//assinging default values to proprties that doesnt exist in the object
// const{firstName:fname,age=10}=user;
// console.log(fname);
// console.log(age);//but if a proprty called age is present in the object it will replace the default value and print the object proprty value

//if we want to acess a property in the nested object
// const{firstName:fname,age=10,address:{city}}=user;
// console.log(fname);
// console.log(age);
// console.log(city);

//use of rest operator in destructuring
const {firstName,...userInfo}=user;
console.log(firstName);
console.log(userInfo);//this will print the rest of the values as object


//array destructuring
const scores=[10,20,99,334];
// const[x,y]=scores;
// console.log(x);
// console.log(y);//this will acess the first and second elements of the array

//rest operator in array destructuring
const [x,b,...other]=scores;
console.log(x);
console.log(b);
console.log(other);//this will the rest of the elments as an array