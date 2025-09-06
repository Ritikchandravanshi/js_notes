// “A Promise in JavaScript is an object that represents the eventual completion (success) or failure of an asynchronous operation, and its resulting value.”

// 🔑 Interview Keywords:

// Object → represents future value.

// States → pending → fulfilled → rejected.

// Handles async operations without callback hell.

// Consumed using .then(), .catch(), .finally().

// Introduced in ES6.


let pr = new Promise(function(res , rej ){
     setTimeout(()=>{
        let rn = Math.floor(Math.random()*10);
        if(rn>5){
             res("yes you do it with " + rn);
        }else{
             rej("no so sorry you can't do it with"+rn);
        }
     } , 3000);
});

pr.then(function(val){
    console.log(val); 
}).catch(function(val){
     console.log(val); 
}).finally(function(){
    console.log("promise settled (dono m handle hoga )");
})