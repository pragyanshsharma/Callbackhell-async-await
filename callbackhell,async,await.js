/*
//simple promisified function 
function setTimeoutPromisified(duration){
    return new Promise (function(resolve){
        setTimeout(resolve, duration);
    });
}
setTimeoutPromisified(1000).then(function(){
    console.log("1 second passed");
});
*/

//callback hell example
/*
setTimeout(function(){
    console.log("hi");//prints hi after 1 sec 
    setTimeout(function(){
        console.log("hello");//prints hello after 2 sec
        setTimeout(function(){
            console.log("welcome");//prints welcome after 3 sec
        },1000);
    },1000);
}, 1000);
*/
//here we have nested setTimeouts which is called callback hell
//when one callback is inside another callback it is called callback hell
//to avoid callback hell we use promises and async await


/*
//promise chain example to avoid callback hell
function setTimeoutPromisified(duration){
    return new Promise(function(resolve){
        setTimeout(resolve, duration);
    });
}
setTimeoutPromisified(1000).then(function(){
    console.log("hi");
    setTimeoutPromisified(3000).then(function(){
        console.log("hello");
        setTimeoutPromisified(1000).then(function(){
           console.log("welcome");
        });
    });
});
//OR
function setTimeoutPromisified(duration){
    return new Promise(function(resolve){
        setTimeout(resolve, duration);
    });
}
setTimeoutPromisified(1000).then(function(){
    console.log("hi");
})
   .then(function(){
    return setTimeoutPromisified(3000);
    })
   .then(function(){
    console.log("hello");
    return setTimeoutPromisified(1000);
    })
   .then(function(){
    console.log("welcome");
    });
//here we have used chains of calling promisified functions(nesting of .then())
 */



//async await example to avoid callback hell 
/*
setTimeoutPromisified = function(duration){
    return new Promise(function(resolve){
        setTimeout(resolve, duration);
    }); 
}

async function displayMessages(){
    await setTimeoutPromisified(1000);
    console.log("hi");
    await setTimeoutPromisified(3000);
    console.log("hello");
    await setTimeoutPromisified(1000);
    console.log("welcome");
}
displayMessages();
console.log("Messages will be displayed after some time");  //when this line is printed, the async function is still working in the background
//here we have used async await to avoid callback hell and make code look synchronous
//async function always returns a promise
//await is used to wait for a promise to resolve before moving to the next line
*/


//promisified file read example using async awaitm 
/*
const fs = require("fs");
setTimeoutPromisified = function(duration){
    return new Promise(function(resolve){
        setTimeout(resolve, duration);
    }); 
}
function readFileAsync(){
    return new Promise(function(resolve){
        fs.readFile("sample.txt","utf-8", function(err,data){   
            resolve(data);
    })
    });
}
async function solve(){
    await readFileAsync(1000);
}
solve();
console.log("File read operation initiated");
*/
//here we have used async await to read file content asynchronously without blocking the main thread
//the console.log will be printed first and then the file content will be read in the background

/*
//resolve and reject example using promises
const fs = require("fs");
setTimeoutPromisified = function(duration){
    return new Promise(function(resolve){
        setTimeout(resolve, duration);
    }); 
} 
function readFileAsync(){
    return new Promise(function(resolve, reject){
        fs.readFile("sample.txt","utf-8", function(err,data){   
            if(err){
                reject("file not found");
            }
            else{
                resolve(data);
            }
        });
    });
}
readFileAsync().then(function(data){
    console.log(data);
}).catch(function(err){
    console.log(err);
});
*/
//here we have used promise to read file content asynchronously and handle error if file not found
//the then block is executed if promise is resolved and catch block is executed if promise is rejected
//this is how we handle asynchronous operations using promises and async await in javascript    