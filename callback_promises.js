//call back is used when we need to call back a function in asynchronous mode when the below fuction is called it will try to execute the code but when the function enters the stack its data in the function get delayed due to set timeout and eventually the end code below gets executed and the data in the queeue gets destroyed so to overcome this call back was introduced
// console.log("start");
function getDataFromAPI(callback){
    setTimeout(()=>{
        callback("Debug Media");
    },3000);
}
getDataFromAPI((value)=>{
    console.log(value);
});
// console.log("End");//so here using this call back we can get the code of function gets executed after 3 seconds


//we can use this call back with multiple functions
// console.log("start");
// function getDataFromAPI(callback){
//     setTimeout(()=>{
//         callback(5);
//     },1000);
// }
// function getDataFromAPI2(callback){
//     setTimeout(()=>{
//         callback(5);
//     },1000);
// }
// function getDataFromAPI3(callback){
//     setTimeout(()=>{
//         callback(5);
//     },1000);
// }
// getDataFromAPI((value)=>{
//     getDataFromAPI2((api2val)=>{
//         getDataFromAPI3((api3val)=>{
//             console.log(api3val+api2val+value);
//         });
//     });
// });//this will print 15 the sum of the values the three functions return the result will arrive after 3 second delay
// console.log("End");
//but if the delay gets longer with many functions and loop it will take a long time this is called calll back hell so promise was introduced to overcome this drawback 


//promise

//resolve

// const promise=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("sucess!");
//     },3000);
// });
// promise.then((response)=>{
//     console.log(response);
    
// });

//reject

// const promise=new Promise((resolve,reject)=>{
//     reject("Failed!");
// });
// promise
//     .then((response)=>{
//     console.log(response);
    
//     })
//     .catch((error)=>{
//         console.log(error)
//     });
//now this will print fail whenever we write reject we have to add .catch

//this will add the the values 5 of the two functions and return 10
// console.log("start");
// function getDataFromAPI(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(num);
//         },1000);
//     });
    
// }
// function getDataFromAPI2(num){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(num);
//         },1000);
//     });
// }
// getDataFromAPI(5)
//     .then((response)=>{
//         return getDataFromAPI2(response+5);
//     })
//     .then((response)=>{
//         console.log(response);
//     });

//all

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
// });
// promise1.then((res)=>{
//     console.log(res);
// });
// promise2.then((res)=>{
//     console.log(res);
// });//now this will print the two promises in console this how we normally do

//if  all promises succeed it wil print otherwise if one promise fail it will show promise failed
// const allPromises=Promise.all([promise1,promise2]);
// allPromises.then((res)=>{
//     console.log(res.flat());//flat is used to falt out a nested array
// });

//if one promise it will fail
// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     reject(["API Failed"]);
// });
// const allPromises=Promise.all([promise1,promise2]);
// allPromises
//     .then((res)=>{
//     console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });//this will show api failed

//all settled
//in all settled even if one API fails it will print the other it shows fail when all API's fail

// const promise1=new Promise((resolve,reject)=>{
//     //resolve(["Javascript","Java"]);
//     reject(["API Failed"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     //resolve(["React","Angular"]);
//     reject(["API Failed"]);//now this will print ApI failed because all API was rejected
// });
// const allPromises=Promise.allSettled([promise1,promise2]);
// allPromises
//     .then((res)=>{
//     console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });//this wiil print the second api's as first is rejected


//Any
//this will return one API even if all the promises gets resolved it will only return one API but if any of the Api fail it will return another API if one fails and will retyrn API fail when all API gets rejected

// const promise1=new Promise((resolve,reject)=>{
//     resolve(["Javascript","Java"]);
//     //reject(["API Failed"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
//     // reject(["API Failed"]);//now this will print ApI failed because all API was rejected
// });
// const allPromises=Promise.any([promise1,promise2]);
// allPromises
//     .then((res)=>{
//     console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });


//race

//in this it will return one APi even if all gets resolved or any gets rejected
// const promise1=new Promise((resolve,reject)=>{
//     // resolve(["Javascript","Java"]);
//     reject(["API Failed"]);
// });
// const promise2=new Promise((resolve,reject)=>{
//     resolve(["React","Angular"]);
//     // reject(["API Failed"]);
// });
// const allPromises=Promise.race([promise1,promise2]);
// allPromises
//     .then((res)=>{
//     console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });


//Async Await
// const promise1=new Promise((resolve,reject)=>{
//     // resolve(["Javascript","Java"]);
//     reject(["API Failed"]);
// });

// promise1
//     .then((res)=>{
//         console.log(res);
        
//     })
//     .catch((err)=>{
//         console.log(err);
        
//     });

//you can use this code instead of the above it is for the same thing but thecode below is much better and less code
// async function fetchData(){
//     const response = await promise1;
//     console.log(response);
// }
// fetchData();

//the above using arrow function
// const fetchData=async()=>{
//     const response = await promise1;
//     console.log(response);
// }
// fetchData();

//immediately invoked functions cannot be called again

//if the API gets rejected we use try catch block you can use this for resolve and reject
// const fetchData=async()=>{
//     try{
//         const response = await promise1;
//         console.log(response);
//     }catch (error){
//         console.log(error);
        
//     }
// }
// fetchData();


//pro tips
// const genericFetchData= async(url)=>{
//     try{
//         const response=await fetch(url);
//         const data= await response.json();
//         return data;
//     }catch(error){
//         console.log(error);
//         return error;
//     }  
// };

// const fetchAPIData=async()=>{
//     try{
//         const response=await genericFetchData("https://jsonplaceholder.typicode.com/todos/1");
//         console.log(response);
//     }catch(error){
//         console.log(error);

//     }
// };
// fetchAPIData();//now we can print this multiple times using the above function block

//now lets solve try
const genericFetchData= async(url)=>{
    try{
        const response=await fetch(url);
        const data= await response.json();
        return [data,null];
    }catch(error){
        console.log([null,error]);
        return error;
    }  
};

const fetchAPIData=async()=>{
    const [data,error]=await genericFetchData("https://jsonplaceholder.typicode.com/todos/1");
    if(data){
        console.log(data);
        return;
    }
    genericError(error);
};
fetchAPIData();