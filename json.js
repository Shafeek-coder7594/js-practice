//json

//this is printing a normal object
const strObject={
    id:0,
    name:"debug",
    company:"google",
};
console.log(strObject);

//how the above is written in json
const strJSON=`{
"id":0,
"name":"debug",
"company":"google"
}`;
console.log(strJSON);//this will be a string type

//to covert it to object we use JSON parse
// const parsedJSON=JSON.parse(strJSON);
// console.log(parsedJSON);

//to convert an object to string again we use JSON stringify
// const stringifyJSON=JSON.stringify(parsedJSON);
// console.log(stringifyJSON);

//if we only want the name to be converted to string we use
const parsedJSON=JSON.parse(strJSON).name;
console.log(parsedJSON);