
//inheritance in js 

//classical inheriitance jisme ham extends or supar ka use karte h or same hotah jese cpp m hiota h
//prtotypal inheritance ab ye srf js m hi hota h or haa main baat ye h ki classess toh  hoti nahi thi js m pehle toh fir iski madad se inheritance hota tha or main baat ye h ki 
//object to object hota h ye 

let coffee = {
    color : "dark" , 
    drink : function(){
        console.log("gut gut gut ");
    }

}

let arbiacoffee = Object.create(coffee);

arbiacoffee.taste = "bitter";

arbiacoffee.drink();



