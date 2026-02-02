// the ways we can write string in java script
//1st method
// const var1="code malayalam. it\"s wonderful";
// console.log(var1);

// //2nd method
// const var2='code malayalam. it\'s wonderful';
// console.log(var2);

// //3rd method
// const var3=`code malayalam. it's wonderful`;
// console.log(var3);//in this method we can use single quote or double quote without worry and it has mainly two advantages
// 1) multiline string
// 2) expression inside string (template literal)

//multiline string
// const var4=`code malayalam
// it's wonderful
// and easy`;
// console.log(var4);

//expression inside a string
// const productName="pen";
// const price="12 rs";
// const value=`the ${productName} is ${price}`;
// console.log(value);

// we can also add any java script single line statement
// const productName="pen";
// const price=12;
// const value=`the ${productName} is ${price}`;
// const msg=`the product is ${price > 10 ?'costly':'cheap'}`;
// console.log(value);
// console.log(msg);

//we can also nest it with other literals
// const productName="pen";
// const price=12;
// const value=`the ${productName} is ${price}`;
// const msg=`the product is ${`hello ${price}`}`;
// console.log(value);
// console.log(msg);


//use in html
// const products=[
//     {
//         productName:'pen',
//         price:10,
//     },
//     {
//         productName:'book',
//         price:20,
//     },
// ];
    
// document.body.innerHTML=products.map((item)=>{
//     return `
//     <div class="item">
//         <h4>${item.productName}</h4>
//         <div>price:${item.price}</div>
//     </div>`;
// });


// let productName="laptop";
// let quantity=2;
// let description2=`i have ordered ${quantity} ${productName}`;

// //we can add functions with strings
// function estimatedDelivery(){
//     return "01-05-2025"
// }

// let description3=`i have ordered ${quantity} ${productName} the estimated delivery of the product is
// ${estimatedDelivery()}`;
// console.log(description2);