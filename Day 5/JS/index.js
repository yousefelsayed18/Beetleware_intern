console.log("start");
// hands on
setTimeout(() => console.log("timeout"), 0);

Promise.resolve()
  .then(() => console.log("p1"))
  .then(() => console.log("p2"));

console.log("end");



console.log("X");

setTimeout(() => {
  console.log("Y");
}, 0);

Promise.resolve().then(() => {
  console.log("Z");
});

console.log("W");


function one (){
    return new Promise(function(callback){
        console.log("ONE");
        callback()
    })
}
function tow (){
    return new Promise(function(callback){
        console.log("tow");
        callback()
    })
}
function three (){
    return new Promise(function(callback){
        console.log("three");
        callback()
    })
}

one().then(tow).then(three)

// 1 3 2

console.log(1);

setTimeout(function x (){console.log(2) ;
},0)

console.log(3);


// notes

//Call Stack
// المكان اللي JavaScript بينفّذ فيه الكود سطر بسطر أول ما السطر يخلص يتشال من ال stack 

//Web APIs
//زي setTimeout و fetch و DOM events promises

//Macrotask
// DOM events   setInterval بتستقبل الحاجات اللي جاية من setTimeout , 
//Microtask
// بتتنفز قبل الMacrotask 
//بتستقبل     Promise.then async/await

