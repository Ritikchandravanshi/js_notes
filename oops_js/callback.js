


//ek function ko jab app ek or function bhej dete ho paramaerter m toh us parameeter wale function ko call back kahte h 

// function kuchDerBaadChalunga(fnc){

//     setTimeout(fnc,Math.floor(Math.random()*10)*1000);
// }

// kuchDerBaadChalunga(function(){
//     console.log("hey");
// });

//synchronus callback

// function greet(name, callback) {
//   console.log("Hello " + name);
//   callback(); // function call later
// }

// function afterGreeting() {
//   console.log("This runs after greeting.");
// }

// greet("Ritik", afterGreeting);

//**********call back hell*******/

function profileData(username , cb){
console.log("fetching user....")
    setTimeout(()=>{
        cb({username , age : 25 , email : "hritik@gmail.com"})
    }, 3000)
}

function savePost(id , cb){
    console.log("fetching post saved");
    setTimeout(() =>{
        cb({_id:id , post: ["hey " , "hlo" , "gm"]});

    },3000)
}
function FilterPost(id , cb){
    console.log("fetching  filtered post....");
    setTimeout(() =>{
        cb({_id: id , post: ["hey "]});

    }, 3000)
}
function last(id , cb){
    console.log("final....");
    setTimeout(()=>{
        cb({_id : id , last : "congrats"});
    } , 3000);
}

 
profileData("hritik" , function(data){
    console.log(data);
    savePost(data._id , function(post){
        console.log(post);
     FilterPost(data._id , function(filter){
        console.log(filter);
        last(data._id , function(last){
            console.log("congratulations");
        })
     })
    })
})