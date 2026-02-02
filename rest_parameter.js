// function sum(x,y){
//     console.log(x+y);
// }
// sum(2,3);//the problems with these functions is that we can only pass only limited number of arguments in here it is 2 but if we want to pass indefinite number of arguments we use rest parameters
 
function sum(...values){
    let sum=0;
    values.map(d =>sum+=d);
    console.log('sum =',sum);
}
// sum(2,3);
// sum(2,3,4);
// sum(10,4,6,9,10,30);//by using the rest operator we can pass indefinite number of values asan array using rest operator

function calculate(type,...values){
    type(...values);
}
calculate(sum,2,3,5);//now it will print the sum of 2 3 5
