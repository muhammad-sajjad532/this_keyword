//this in global space
console.log(this); //window object - global object

// this inside a function
function a(){
    console.log(this); //window object - global object in case of non strict mode
}
a();
//now in strict mode
function b(){
    "use strict";
    console.log(this); //undefined in case of strict mode - this in strict mode - (this substitution)
}
b();

//this value depends on how this is called
window.b(); //window object - global object because call with reference of window object

//this inside a object's methodx 
const obj = {
    name : "Muhammad Sajjad",
    getName: function(){
        console.log(this.name);
    }
}
obj.getName(); //Muhammad Sajjad - this refers to the object that is calling the method

//call apply bind methods (shring methods)
const obj2 = {
    name : "Azmat Khan",
}
obj.getName.call(obj2); //Azmat Khan - this refers to the object that is passed as first argument in call method

//this inside arrow function
const obj3 = {
    name : "Ali",
    getName: () => {
        console.log(this.name);
    }
}
obj3.getName(); //undefined - this refers to the global object

//this inside nested arrow function
const obj4 = {
    name : "Sara",
    getName: function() {
        const inner = () => {
            console.log(this.name);
        }
        inner();
    }
}
obj4.getName(); //Sara - this refers to the object that is calling the method

//this inside DOM