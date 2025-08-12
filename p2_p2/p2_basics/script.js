

// let h1 = document.createElement("h1");
// h1.textContent = "Hello, World!";

// document.body.append(h1); or
// document.querySelector("body").append(h1) //script k baad 
// document.querySelector("body").prepend(h1)  //script k pehle add hoga 
// document.querySelector("body").removeChild(h1)

// let adding = document.querySelector("h1");

// adding.classList.add("hritik");

// let adding = document.querySelector("h1");

// adding.classList.remove("hritik");

// let cl = document.querySelector(".hritik");
// console.dir(cl)

// let cl2= document.querySelectorAll(".hritik");
// console.log(cl2)

// let slt = document.querySelectorAll("ul li:nth-child(2n)");
// slt.forEach((element) => {

//     element.classList.add("highlight");
// })

// let s = document.querySelector(".hritik").addEventListener("click" , (e)=>{
//        e.target.style.color = "red"; 
// })

// document.querySelector("input").addEventListener("input" , (dtls)=>{
//     console.log(dtls.data);
// })
// let heading = document.querySelector("#heading");
// document.querySelector("select").addEventListener("change" , (dtl)=>{
//    heading.textContent = `${dtl.target.value} is selected`;
// })

// let inputs = document.querySelectorAll("input");

// let form = document.querySelector("form")
// let main = document.querySelector("#main");

// form.addEventListener("submit" , (e)=>{
//    e.preventDefault();
   
//    let card = document.createElement("div")
//    card.classList.add("card");

//    let profile = document.createElement("div")
//    card.classList.add("profile");

//   let img = document.createElement("img")
//   img.setAttribute("src" , inputs[0].value);

//   let h3 = document.createElement("h3");
//   h3.textContent = inputs[1].value;
//   let h5 = document.createElement("h5");
//   h5.textContent = inputs[2].value;
//   let p = document.createElement("p");
//   p.textContent = inputs[3].value;

// profile.appendChild(img);

// card.appendChild(profile);

// card.appendChild(h3);
// card.appendChild(h5);
// card.appendChild(p);

// main.appendChild(card);

// inputs.forEach((e)=>{
//    e.value = "";
// })

// })

// let container = document.querySelector(".container");

// window.addEventListener("mousemove" , (e)=>{
//    container.style.top = e.clientX + "px";
//    container.style.left = e.clientY + "px";
//    console.log(e)
// })

// let ul1 = document.querySelector(".ul").addEventListener("click" , (e)=>{
   
//     e.target.classList.toggle("lt");
// })


// let div = document.querySelector(".div").addEventListener("click" , (e)=>{
//     console.log("div is clikced")
// })

// let a = document.querySelector(".a").addEventListener("click" , (e)=>{
//     console.log("a is clikced")
// })

// let b = document.querySelector(".b").addEventListener("click" , (e)=>{
//     console.log("b is clikced")
// })
// let c = document.querySelector(".c").addEventListener("click" , (e)=>{
//     console.log("c is clikced")
// } , true)
// let button = document.querySelector("button").addEventListener("click" , (e)=>{
//     console.log("btn is clikced")
// })

// let span = document.querySelector("span");
// let inp = document.querySelector("input")

// inp.addEventListener("input" , (e)=>{
   
//      span.innerText = inp.value.length;
// })

// let frm = document.querySelector("form");

// let nm = document.querySelector("#name");

// frm.addEventListener("input" , (e)=>{
//     e.preventDefault();

//     if(nm.value.length <=2){
//         document.querySelector("#hide").style.display ="initial";
//     }else{
//         document.querySelector("#hide").style.display ="none";
//     }
// })

// //form submission rokna 
// frm.addEventListener("submit" , (e)=>{
//     e.preventDefault();
//     if(nm.value.length <=2){
//         e.preventDefault(); //form submission rokna
//         alert("name should be more than 2 char")
//     }
// const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook)\.com$/;


// let ans = emailRegex.test("ritik@gmail.com");
// console.log(ans);

// })

