var d =Math.floor((Math.random() * 6) +1);
var e =Math.floor((Math.random() * 6) + 1);
document.querySelector(".img1").setAttribute("src", "./images/dice" + d + ".png");
document.querySelector(".img2").setAttribute("src", "./images/dice" + e + ".png");

if(d>e){
    document.querySelector("h1").innerHTML = "Player1 wins";
}
 else if(d===e){
    document.querySelector("h1").innerHTML = "DRAW";
    }
else{
    document.querySelector("h1").innerHTML = "Player2 wins";
}

