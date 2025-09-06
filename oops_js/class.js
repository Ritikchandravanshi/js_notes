class PencilClass{

constructor(name  , price , sale , color){
    this.name = name;
    this.price = price;
    this.sale  = sale;
    this.color = color;

}

erase(){
    document.querySelectorAll("h1").forEach((ele)=>{
        if(ele.style.color == this.color){
            ele.remove();
        }
    })
}

write(text){
    let ele = document.createElement("h1");
    ele.textContent = text;
    ele.style.color = this.color;
    document.body.appendChild(ele);
}


}

let p3 = new PencilClass("Hritik" , 34 , 3400 , "red" );
let p4 = new PencilClass("ram" , 55 , 2500 , "blue" );