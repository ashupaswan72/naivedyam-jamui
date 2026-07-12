const cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartList = document.getElementById("cart-list");

const subtotal = document.getElementById("subtotal");

const total = document.getElementById("total");

let totalPrice = 0;

function loadCart(){

cartList.innerHTML="";

if(cart.length===0){

cartList.innerHTML="<h2>Your cart is empty.</h2>";

subtotal.innerHTML="₹0";

total.innerHTML="₹50";

return;

}

cart.forEach((item,index)=>{

const div=document.createElement("div");

div.className="cart-item";

const price=parseInt(item.price.replace("₹",""));

const itemTotal=price*item.quantity;

totalPrice+=itemTotal;

div.innerHTML=`

<img src="${item.image}">

<div>

<h3>${item.name}</h3>

<p>₹${price}</p>

<div class="quantity">

<button onclick="decrease(${index})">-</button>

<span>${item.quantity}</span>

<button onclick="increase(${index})">+</button>

</div>

</div>

<button class="remove" onclick="removeItem(${index})">

<i class="fa-solid fa-trash"></i>

</button>

`;

cartList.appendChild(div);

});

subtotal.innerHTML="₹"+totalPrice;

total.innerHTML="₹"+(totalPrice+50);

}

function increase(index){

cart[index].quantity++;

save();

}

function decrease(index){

if(cart[index].quantity>1){

cart[index].quantity--;

save();

}

}

function removeItem(index){

cart.splice(index,1);

save();

}

function save(){

localStorage.setItem("cart",JSON.stringify(cart));

totalPrice=0;

loadCart();

}

document.getElementById("checkoutBtn").onclick=function(){

window.location.href="checkout.html";

}

loadCart();