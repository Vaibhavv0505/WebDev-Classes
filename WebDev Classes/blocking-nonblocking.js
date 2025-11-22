//syncronous or blocking -- executeline by line
//Asyncronous or non-blocking -- does not execute line by line---will call back fire
const fs = require("fs");
let text = fs.readFile("teext.txt", "utf-8",(err,b)=>{
    console.log(err,b);
} );
console.log("dfghjk")