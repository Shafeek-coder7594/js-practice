// let originalValue=3;
// let copiedValue=originalValue;
// console.log(originalValue);
// console.log(copiedValue);

// copiedValue=20;
// console.log(originalValue);
// console.log(copiedValue);//primitive data types always create deep copy

//shallow copy
// let originalValue={
//     name:'john',
//     age:20
// };
// let copiedValue=originalValue;
// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name='aria';
// console.log(originalValue);
// console.log(copiedValue);//shallow copy will mutate the original objects if there is any changes in the copied objects

//we can create deep copy of objects using JSON
// let originalValue={
//     name:'john',
//     age:20
// };
// let copiedValue=JSON.parse(
//     JSON.stringify(originalValue)
// );
// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name='aria';
// console.log(originalValue);
// console.log(copiedValue);//this will not mutate the original objevcts when changes occur in the copied object this is a deep copy
//but it has disadvantage that is it cannot copy functions inside an object

//using object.assign to create a partial deep copy
// let originalValue={
//     name:'john',
//     age:20,
//     getName:function(){
//         return this.name;
//     }
// };
// let copiedValue=Object.assign({},originalValue);
// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name='aria';
// console.log(originalValue);
// console.log(copiedValue);//as you can see this will copy the function and dont mutate the original object
//but if we include nested objects in the original object and then mutate the value of nested object in the copied object then it will also mutate the orginal object
//that is why it is called partial deep copy

//using spread operator

// let originalValue={
//     name:'john',
//     age:20,
//     getName:function(){
//         return this.name;
//     }
// };
// let copiedValue={...originalValue};
// console.log(originalValue);
// console.log(copiedValue);

// copiedValue.name='aria';
// console.log(originalValue);
// console.log(copiedValue);//this will print a partial shallow copy like the oject.assign but we can use spread operator to create the deep copy

//creating a deep copy
let originalValue={
    name:'john',
    age:20,
    getName:function(){
        return this.name;
    },
    address:{
        city:'delhi',
        country:'india',
    }
};
let copiedValue={...originalValue};
console.log(originalValue);
console.log(copiedValue);

copiedValue={
    ...copiedValue,
    name:'alisha',
    address:{
      ...copiedValue.address,
      city:'goa'
    }
}
console.log(originalValue);
console.log(copiedValue);//now this is a deep copy                     