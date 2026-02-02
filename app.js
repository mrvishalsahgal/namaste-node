require("./imp.js");
const {sum, checkvariable} = require("./sum.js");

// import {sum} from "./sum.js";

var a = 10;
var b = 30;
console.log(a + b); 


console.log("Hello World"); 

sum(a, b);

console.log(globalThis === global);
