// const users=['sam','peter','daniel'];
// function transform(value){
//     return value.toUpperCase();
// }
// const modifiedUsers=users.map(transform);
// console.log(modifiedUsers);//this will upper case converted of array users

//another way of using math for the same functionality
// const modifiedUsers=users.map(function(value)
// {
//     return value.toUpperCase();
// });
// console.log(modifiedUsers);//this will upper case converted of array users

//another way
// const modifiedUsers=users.map((value)=>{
//     return value.toUpperCase();
// });
// console.log(modifiedUsers);//this will upper case converted of array users

//if there is a single line in return the we can remove return
const modifiedUsers=users.map((value)=>value.toUpperCase());
console.log(modifiedUsers);//this will upper case converted of array users

const users2=[
    {id:1,name:'alisha'},
    {id:2,name:'kunal'},
    {id:3,name:'raj'},
    {id:4,name:'veer'}
];
const user_list=users2.map(user=>user.name);
console.log(user_list);//we can print the names using map function