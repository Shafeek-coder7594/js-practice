// const user={
//     name:'nisha',
//     address:{
//         city:'delhi'
//     }
// };
//console.log(user.address);
//we use optional chaining when we are not sure if that property is there in the function

//lets comment address and acess it using optional chaining
// console.log(user?.address);//by using optional chaining we can avoid errors when acessing these proprties

//usage of optional chaining in functions
const user={
    name:'nisha',
    address:{
        city:'delhi'
    }
};
console.log(user.getName?.());//we will get undefined becuse we dont have a function named getName in the user object