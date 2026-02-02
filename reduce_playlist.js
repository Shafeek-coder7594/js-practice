// const score=[100,200,40,10];
// function calculate(score){
//     let sum=0;
//     for(let i=0;i<score.length;i++){
//         sum=sum+score[i];
//     }
//     return sum;
// }
// console.log(calculate(score));//this will print the sum of the array score

// //but using reduce function we can do it in a much easier way
// // let totalScore=score.reduce(function(accumaltor,value){
// //     return accumaltor+value;
// // },0);
// // console.log('total score =',totalScore);

// //using arrow function along with reduce 
// let totalScore=score.reduce((accumaltor,value)=>accumaltor+value,0);
// console.log('total score =',totalScore);



//combination of map reduce filter
const employees=[
    {id:1,name:'alisha',profile:'senior developer',rating1:5,rating2:10},
    {id:2,name:'kunal',profile:'junior developer',rating1:8,rating2:10},
    {id:3,name:'raj',profile:'senior developer',rating1:8,rating2:10},
    {id:4,name:'veer',profile:'junior developer',rating1:7,rating2:10},
    {id:5,name:'sahil',profile:'senior developer',rating1:6,rating2:10}
];

const seniordevelopers=employees.filter(emp=>emp.profile==='senior developer');
const totalRating=seniordevelopers.map(emp=>emp.rating1+emp.rating2);
const totalRatingScore=totalRating.reduce((acc,score)=>acc+score,0);
console.log(seniordevelopers);
console.log(totalRating);
console.log(totalRatingScore);


//we can use chaining to include all these functions in asingle code line
const totalScore=employees.filter(emp=>emp.profile==='senior developer')
.map(emp=>emp.rating1+emp.rating2)
.reduce((acc,score)=>acc+score,0);
console.log(totalScore);