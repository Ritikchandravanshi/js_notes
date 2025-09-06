function getuser(){
fetch("https://randomuser.me/api/?results=3")
.then(rawdata => rawdata.json())
.then(data  =>{
    //ye karna nahi toh cards add hote hi jayege 
    document.querySelector(".main").innerHTML = "";

 data.results.forEach(users => {
 
const card = document.createElement('div');
card.className = 'max-w-sm bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col items-center p-6';

const img = document.createElement('img');
img.className = 'h-24 w-24 rounded-full object-cover mb-4';
img.src = users.picture.large;
img.alt = 'User Avatar';

const h2 = document.createElement('h2');
h2.className = 'text-xl font-semibold text-white';
h2.textContent = users.name.first;

const p = document.createElement('p');
p.className = 'text-gray-400 mb-2';
p.textContent = 'Frontend Developer';

const button = document.createElement('button');
button.className = 'mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition';
button.textContent = 'Follow';

// Append children to card
card.appendChild(img);
card.appendChild(h2);
card.appendChild(p);
card.appendChild(button);

document.querySelector(".main").appendChild(card);
console.log(users)

 });
}).catch((err)=>{
    console.log(err);
})
}
getuser();

let btn = document.querySelector(".btn");
btn.addEventListener("click" , ()=>{
getuser();
})