//spread operator
// const users=['user1','user2'];
// console.log(users);//normal printing this will print it as an array

// console.log(...users);// but this will print this as an individual values

//spraed operator with array

const team1=['user1','user2'];
const team2=['user3'];
const newTeam=team1.concat(team2);//using concat to merge two arrays
console.log(newTeam);

//using spread operator
const myTeam=[...team1,...team2];//using spread operator to merge two arrays
console.log(myTeam);//if we have only two arrays to merge then concat is easy but if we have multiple number of arrays to merge then use spread

const newTeamMember="newTeamMember";
console.log(team1.concat(newTeamMember));//this will print newTeamMember as one of the elements 

//but when we use spread operator it is differnt
console.log([...team1,...newTeamMember]);//this will print each letter of the word newTeamMember as elements so for the above use concat is better


//copying array 
//normal method to copy
// console.log('...copying array...');
// const productList1=['phone','adapter'];
// const newProduct=productList1;
// //const newProduct=[...productList1];// to avoid the mutable object property we can avoid the changes in both array 
// console.log(productList1);
// console.log(newProduct);
// newProduct.push('camera');//pushing an a elment in to the array
// console.log(productList1);
// console.log(newProduct);//although we pushed the value into the newProduct we can see the same changes in both the productList1 and newProduct this is the affect of mutable object property of array


//using spread operator in objects
const emp={
    name:'john',
    job:'developer'
};

const personalDetail={
    age:20,
};

const clonedEmployee={...emp};//to create a copy of the object 'emp'
console.log(emp);
console.log(clonedEmployee);

const employeeDetails={...emp,...personalDetail};//to merge two arrays using sprewad operator
console.log(employeeDetails);


//spread operator in function calls
console.log(Math.min(10,5,30,3,90));//this will print the min value of the given values

const scoreList=[100,40,200,869];
console.log(Math.min(...scoreList));//this will print the max value as we use spread operator because max or min math cannot accept arrays so we use spread operator to spread it
console.log(Math.max(...scoreList));//this will print the max value 

//immutability with spread perator

const todos=[
    {task:'reading', completed:'true'},
    {task:'printing', completed:'false'},
];
function addToDO(newToDo){
    return [
        ...todos,
        {...newToDo}
    ]
}
const newList=addToDO({task:'recording', completed: 'false'});
console.log(todos);//using the spread operator in the function we mad the object todos an immutable object and changes occur in the newList will not affect todos
console.log(newList);