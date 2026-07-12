/* ==========================================
   NAIVEDYAM
   script.js
========================================== */

// ============================
// MOBILE MENU
// ============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

menuToggle.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

// ============================
// ACTIVE NAVBAR LINK
// ============================

const currentPage=window.location.pathname.split("/").pop();

const links=document.querySelectorAll(".nav-links a");

links.forEach(link=>{

const href=link.getAttribute("href");

if(href===currentPage){

link.classList.add("active");

}

});

// ============================
// STICKY HEADER
// ============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});

// ============================
// SCROLL TO TOP BUTTON
// ============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ============================
// CART
// ============================

let cart=JSON.parse(localStorage.getItem("cart"))||[];

// Add to Cart

const cartButtons=document.querySelectorAll(".cart-btn");

cartButtons.forEach((btn,index)=>{

btn.addEventListener("click",()=>{

const card=btn.closest(".product-card");

const product={

id:index+1,

name:card.querySelector("h3").innerText,

price:card.querySelector(".new-price").innerText,

image:card.querySelector("img").src,

quantity:1

};

const exist=cart.find(item=>item.name===product.name);

if(exist){

exist.quantity++;

}else{

cart.push(product);

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

showToast(product.name+" added to cart");

});

});

// ============================
// CART COUNT
// ============================

function updateCartCount(){

const count=document.querySelector(".cart-count");

if(count){

count.innerText=cart.length;

}

}

updateCartCount();

// ============================
// WISHLIST
// ============================

let wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

const hearts=document.querySelectorAll(".wishlist");

hearts.forEach(heart=>{

heart.addEventListener("click",()=>{

heart.classList.toggle("active");

const icon=heart.querySelector("i");

if(icon.classList.contains("fa-regular")){

icon.classList.remove("fa-regular");

icon.classList.add("fa-solid");

}else{

icon.classList.remove("fa-solid");

icon.classList.add("fa-regular");

}

});

});

// ============================
// TOAST MESSAGE
// ============================

function showToast(message){

const toast=document.createElement("div");

toast.className="toast";

toast.innerText=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2500);

}

// ============================
// PRODUCT SEARCH
// ============================

const search=document.getElementById("search");

if(search){

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const products=document.querySelectorAll(".product-card");

products.forEach(product=>{

const text=product.innerText.toLowerCase();

if(text.includes(value)){

product.style.display="block";

}else{

product.style.display="none";

}

});

});

}

// ============================
// HERO ANIMATION
// ============================

const hero=document.querySelector(".hero");

if(hero){

hero.style.opacity="0";

setTimeout(()=>{

hero.style.transition="1s";

hero.style.opacity="1";

},300);

}

// ============================
// FOOTER YEAR
// ============================

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}

console.log("NAIVEDYAM Loaded Successfully");
// =========================
// LOGIN / LOGOUT
// =========================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const loginBtn = document.querySelector(".login-btn");

if(loginBtn){

if(currentUser){

loginBtn.innerHTML = "Logout";

loginBtn.href = "#";

loginBtn.onclick = function(){

localStorage.removeItem("currentUser");

alert("Logged Out Successfully");

window.location.reload();

};

}

}