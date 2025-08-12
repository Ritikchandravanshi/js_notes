//localstorage  -> browser k andarr data ko store karna jo ki browser band hone p bhi dlete na ho
//"LocalStorage browser ka built-in storage mechanism hai jo key–value 
// pairs me data store karta hai aur ye data browser close hone ke baad bhi persist rehta hai.
//  Iska size limit usually around 5MB hota hai aur ye sirf strings store karta hai, 
//  lekin hum JSON.stringify() aur JSON.parse() ka use karke objects ya arrays ko bhi store kar sakte hain."



// localStorage.setItem("name" , "hritik");
// let val = localStorage.getItem("age" , 25);

// localStorage.setItem("name" , "ritik");
// localStorage.removeItem("name")


//"SessionStorage ek browser storage mechanism hai jo key–value pairs me data store karta hai, 
// lekin iska lifespan sirf tab tak hota hai jab tak browser tab/session open hai. 
// Tab close hote hi data automatically clear ho jata hai."

//"Cookie chhote text files hote hain jo browser me store hote hain aur client–server dono taraf 
// se access ho sakte hain. Inka use mainly user preferences, session tracking, aur authentication ke liye hota hai.
//  Cookies ka size limit ~4KB hota hai aur ye expiry date set karke short ya long term persist kiye ja sakte hain."

// localStorage.clear();

// localStorage.setItem("friends" , JSON.stringify(["raj" , "rahul" , "ram"]));
// // let ans = localStorage.getItem("friends");

// let val = JSON.parse(localStorage.getItem("friends"));