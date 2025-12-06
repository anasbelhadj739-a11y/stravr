
let cart = JSON.parse(localStorage.getItem("cart")||"[]");

function addToCart(item){
 cart.push(item);
 localStorage.setItem("cart",JSON.stringify(cart));
 alert(item+" added to cart");
}

function loadCart(){
 let box=document.getElementById("cartBox");
 if(!box)return;
 box.innerHTML="";
 cart.forEach(i=>box.innerHTML+=`<p>${i}</p>`);
}
