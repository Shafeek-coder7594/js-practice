const header=document.querySelector(".show");

// const deviceWidth=window.matchMedia("(max-width:767px)");
// if(deviceWidth.matches){
//     header.classList.add("hide");
// }//the media query of js is not responsive it is a feature of css in this program it will hide the text when we open the browser if its width is less than 767px will it hide the text

// const deviceWidth=window.matchMedia("(max-width:767px)");
// window.addEventListener("resize",resize);

// function resize(){
//     console.log(window.innerWidth);//this will show the width of the div in px in the console

//     if (deviceWidth.matches){
//         header.classList.add("hide");
//     }
// }//this function will hide the text when width is reduced below 767 like media query in css except that the hidden text will not reappear after it hides so we have to add improvents in this function

// function resize(){
//     console.log(window.innerWidth);//this will show the width of the div in px in the console

//     if (deviceWidth.matches){
//         header.classList.add("hide");
//     }else{
//         header.classList.remove("hide");
//     }
// }//now the file has become responsive it hide text in width below 767px and the text will reappear when the widtth is greater than 767px

const banner=document.querySelector(".banner");
banner.addEventListener("click",()=>{
    header.classList.toggle("hide");
});//this when you click on the black space of the window of the file it will hide the text and the text will reappear when it click on the screen again