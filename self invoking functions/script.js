//self invoking function to print running(this self invoking function will run without calling so we dont need to call it it will immediately invokr itself after execution)
(function myFunc(){
    console.log("running");
})();


//self invoking function for the button example
(function(){
    var button = document.getElementById('hello');//this button is global so it is acessed in the other js file. so when we call the inner html of button the last allocated variable button is this button so it will allocate "bye" in hello button and bye button so it will show bye in when clicking hello button and bye button
    button.style.background='green';
    button.onclick=()=>{
        console.log(button.innerHTML);
    }
    
})();
//to overcome this we use self invoking functions we convert the functions inside both the js files to self invoking or immediately invoking so button value become local to each function so the hello button will have hello and bye button will have bye


//self invoking function  example that can pass arguments
(function (a,b){
    console.log(a,b);
})(15,20)//this willl print 15 and 20 


