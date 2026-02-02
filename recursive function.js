// function countDown(n){
//     for(let i=n;i>0;i--){
//         console.log(i);
//     }
// }//this function will print to three
// countDown(3);

//now lets implement this function using recursive function
// function recursiveCountDown(n){
//     if(n===0)
//     return ;
//     console.log(n);
//     recursiveCountDown(n-1)

// }
// recursiveCountDown(3);


//another function
// function calculateTotal(n){
//     let total=0;
//     for(let i=0;i<=n;i++){
//         total+=i;
//     }
//     return total;
// }
// console.log(calculateTotal(3));//this will print the sum of the numbers from 3 to 1

// //using recursive functions
// function calculateTotalRecursion(n,total=0){
//     if(n==0)
//     return total;
//     return calculateTotalRecursion(n-1,total+=n);
// }
// console.log(calculateTotalRecursion(3));


//recursion usecase in objects
const teamStructure={
    name:'kunal',
    teams:[
        {
            name:'harish',
            teams:[
                {
                    name:'alisha',
                    teams:[],
                }
            ],
        },
        {
            name:'anurag',
            teams:[],
        }
    ]
}
function getTeamDetail(t){
    if(t.teams.length===0)
    return ;
    t.teams.forEach(team=>{
        console.log(team);
        getTeamDetail(team);
    })
}
getTeamDetail(teamStructure);//that is using recursive function we can easily traverse through these objects