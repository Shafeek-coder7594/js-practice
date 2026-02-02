//loacal storage
//it only stores values but it doesnt accept any objects

// localStorage.setItem("id","0");//this will store the data into the local storage
// localStorage.setItem("token","abc");

// localStorage.removeItem("token");//this will remove the item token from the local storage

// document.write(localStorage.getItem("id"));//this will print the data in local storage in the browser

// console.log(localStorage.key(0));//this will print the key of the value "0" in the console

// localStorage.clear();//this will clear everythoing in the local storage

//object will not be displayed or accepted in the local storage so we have to use json
// const obj={
//     id:1,
//     name:"debug",
// };
// localStorage.setItem("data",JSON.stringify(obj));//this will convert an obkject in to string so it can be added to local storage

// document.write(localStorage.getItem("data"));//this will print the data in local storage in the browser in string format
// console.log(JSON.parse(localStorage.getItem("data")));//this will print the item as object in the console using json parse


//this for the project

const input=document.querySelector("input");
const loginBtn=document.querySelector("#login");
const logoutBtn=document.querySelector("#logout");
const h1=document.querySelector("h1");

loginBtn.onclick=()=>{
    if (input.value){
        localStorage.setItem("token",input.value);
        h1.innerText="welcome user";
    }
};
logoutBtn.onclick=()=>{
    localStorage.clear();
    location.reload();

}