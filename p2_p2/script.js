// let frm = document.querySelector("#myForm")
// let email = document.querySelector("#email");
// let pass = document.querySelector("#password");




// frm.addEventListener("submit" , (e)=>{

//     e.preventDefault();

//     const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook)\.com$/;
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;

//     let emailCheck = emailRegex.test(email.value);
//     let passCheck = passwordRegex.test(pass.value);

// if (!emailCheck) {
//   document.querySelector("#emailError").style.display = "block";
// }else{
//     document.querySelector("#emailError").style.display = "none";
// }
// if (!passCheck) {
//   document.querySelector("#passwordError").style.display = "block";
// }else{
//     document.querySelector("#passwordError").style.display = "none"; 
// }

//     if (emailCheck && passCheck) {
//         alert("Form submitted successfully");
//         frm.reset();
//     }


// })

let counter = 10; 
const seting = setInterval((e)=>{
     if(counter >= 0){
    console.log(counter--);
     }
     else{
        setTimeout(seting);
      
     }

} , 1000);

