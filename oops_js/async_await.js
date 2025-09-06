// “async and await are keywords in JavaScript introduced in ES8 (2017) that provide a cleaner, synchronous-looking way to handle asynchronous operations built on top of Promises.”

// 🔑 Interview Keywords:

// async → function ko asynchronous banata hai aur hamesha ek Promise return karta hai.

// await → Promise ke resolve/reject hone ka wait karta hai without blocking the main thread.

// Code ko more readable banata hai compared to .then() / .catch().

// Error handling easy → try...catch.

// Syntactic sugar over Promises.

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

async function ABCD(){
    try{
    let val = await pr;
    console.log(val);
    }catch(err){
        console.log(err);
    }
}

ABCD();