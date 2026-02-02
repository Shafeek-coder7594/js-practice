const employees=[
    {id:1,name:'alisha',profile:'senior developer'},
    {id:2,name:'kunal',profile:'junior developer'},
    {id:3,name:'raj',profile:'senior developer'},
    {id:4,name:'veer',profile:'junior developer'},
    {id:5,name:'sahil',profile:'senior developer'}
];
//  const experienceEmployee=employees.filter(function(emp){
//     return emp.profile==='senior developer';
//  });
//  console.log('senior employee',experienceEmployee);//from here we can filter out the employees who are senior developer using filter

 //another way to write filter with arrow function
const experienceEmployee=employees.filter((emp)=>emp.profile==='senior developer');
 console.log('senior employee',experienceEmployee);//from here we can filter out the employees who are senior developer using filter using arrow function