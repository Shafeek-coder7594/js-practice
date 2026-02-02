
(function(){
    var button= document.getElementById('bye');
    button.style.background='red';//here the button is global variable
    button.onclick=()=>{
        console.log(button.innerHTML);
    }
})();