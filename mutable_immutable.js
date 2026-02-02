//a mutable object can be changed after it is created and immutable object cant
let x=5;
let y=x;
y=y+1;
console.log(x);
console.log(y);//as you can see the changes in y will not affect the x as they are stored in differnt memory locations the primitive data types such as number string boolean symbol,null,undefined etc are immutable

//but reference type data types such as arrays and objects are mutable objects
// let a=['value','value2'];
// let b=a;
// b.pop();
// console.log(a);
// console.log(b);//now we can see that the canges in array a and array b as the 'value2' was removed from both 'a' and 'b' arrays this is called mutable objects instead of different memory locations both  a and b arrays share the same reference

//this is also same in caser of objects
// let c={
//     id:20,
//     name:'john'
// };
// let d=c;
// d.age=20;
// console.log(c);
// console.log(d);//both prints the same output

//but we can make mutable objects to immutable objects two methods for array and objects
let a=['value','value2'];
// let b=a.concat();//using concat() method
let b=[...a];//using spread operator
b.pop();
console.log(a);
console.log(b);//now this has become immutable array object changes in b will not affect a

//for onjects
let c={
    id:20,
    name:'john'
};
// let d=Object.assign({},c);//using object assign method
let d={...c};//using spread operator
d.age=20;
console.log(c);
console.log(d);//now this has become immutable object changes in d will not affect c