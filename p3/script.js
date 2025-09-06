// this ki value 

// -----------------------------------

// global -> window
// function -> window

// method with es5 fnc - object
// method with es6 arrow fnc - window

// es5 function inside es5 method - window
// arrow function inside es6 method - object
// event handler - Element
// class - blank object 

//call apply bind ************************

// this ki value ham function call karte waqt set kar sakte h 

let obj = {
    name : "hritk"
}

function abcd(a ,b , c){
     console.log(this  , a , b , c);
}

// abcd();

// abcd.call(obj , 1 ,2 , 3);

// abcd.apply(obj , [1 , 2 ,3]);

//bind return an function 

let fnc = abcd.bind(obj , 1 ,2 , 3); 
fnc();



