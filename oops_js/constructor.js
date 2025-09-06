
function CreatePencil(name , price , sale , color){

    this.name = name;
    this.price = price;
    this.sale = sale;
    this.color = color;
}

// CreatePencil.prototype.company = "hritik.co";

CreatePencil.prototype.write = (text)=>{

      let ele = document.createElement("h1");
      ele.textContent = text;
      ele.style.color = this.color;
      document.body.appendChild(ele);
    }

let p1 = new CreatePencil("natraj" , 10 , 300 , "red" );
let p2 = new CreatePencil("doms" , 12 , 4560 , "black");
