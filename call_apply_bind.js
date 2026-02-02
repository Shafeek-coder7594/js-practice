//this is mainly used in onjects

// const myObj={
//     a:1,
//     b:2,
//     c:function(){
//         console.log(this);
//     }
// }
// // myObj.c();//now this will print the context where the function was called

// //but if we save this in a variable and print it
// // var aa=myObj.c;
// // aa();//now this will print the window object as now the function will print the context it was called from but there is no context for variable 'aa' so it will print ht window

// //call
// //if we want to set the context of the function to be called to myObj we can use call
// var aa=myObj.c;
// aa.call(myObj);//now this will print as it changes the context to myObj


//apply

// const myObj={
//     a:1,
//     b:2,
//     c:function(a,b){
//         console.log(this,this.a,b);
//     }
// }
// //we can use apply if we have to pass the argument to the function as array
// var k=myObj.c;
// // k.call(myObj,1,2);//this one way of passing arguments 

// k.apply(myObj,[2,3]);//this is using apply to pass the argument but the argument is in array format
// //call and apply has the same function only way it gives the arguments differs

//bind
const myObj={
    a:1,
    b:2,
    c:function(){
        console.log(this);
    }
};
myObj.c=myObj.c.bind(myObj);
let k=myObj.c;
k();// now this wil print the context as "myObj" even if we change the variable it will always call its context  as myObj


//using call apply and bind for function borrowing
// const employee={
//     firstName:'Nisha',
//     lastName:'Singla',
//     getFullName:function(city,profile){
//         console.log(`${this.firstName} ${this.lastName} and city is ${city} work as a ${profile}`);
//     }
// }
// //employee.getFullName();//this wil print nisha singla
// const customer={
//     firstName:'Krunal',
//     lastName:'Sharma',
//     //so we need to get the full name function here but with rewirting the code so we use call apply and bind for it
// }
// employee.getFullName.call(customer,'delhi','artist');//this will now print krunal sharma
// employee.getFullName.apply(customer,['chennai','developer']);//this is using apply method we use array


//if we want we can write this function outside the object
//function for binding
getFullName=function(city,profile){
        console.log(`${this.firstName} ${this.lastName} and city is ${city} work as a ${profile}`);
    }

const employee={
    firstName:'Nisha',
    lastName:'Singla',
};
//employee.getFullName();//this wil print nisha singla
const customer={
    firstName:'Krunal',
    lastName:'Sharma',
    //so we need to get the full name function here but with rewirting the code so we use call apply and bind for it
}
// getFullName.call(customer,'delhi','artist');//this will now print krunal sharma
// getFullName.apply(customer,['chennai','developer']);//this is using apply method we use array
// getFullName.call(employee);//this wil print nisha singla

//bind
// now we can use bind to do the above
// const handler=getFullName.bind(customer);
// handler('goa','instructor');
// handler('Delhi','developer');

// const handler2=getFullName.bind(employee);
// handler2('kochi','ceo');//this will print employee

// //if we want htis to work when an event triggers then we do like this
const obj=document.getElementById('btn');
obj.addEventListener('click',
    getFullName.bind(customer,'delhi','develper')
);//now when we click the button show details it will print the "Krunal Sharma and city is delhi work as a develper"