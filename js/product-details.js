/* ==========================================
   PRODUCT DETAILS PAGE
========================================== */

// ===========================
// IMAGE GALLERY
// ===========================

const mainImage = document.getElementById("mainImage");

const thumbnails = document.querySelectorAll(".gallery img");

thumbnails.forEach(img => {

    img.addEventListener("click", () => {

        mainImage.src = img.src;

        thumbnails.forEach(item => {

            item.style.border = "2px solid transparent";

        });

        img.style.border = "2px solid #8B4513";

    });

});

// ===========================
// QUANTITY
// ===========================

const minusBtn = document.getElementById("minus");

const plusBtn = document.getElementById("plus");

const qtyInput = document.getElementById("qty");

plusBtn.addEventListener("click", () => {

    qtyInput.value = Number(qtyInput.value) + 1;

});

minusBtn.addEventListener("click", () => {

    if (Number(qtyInput.value) > 1) {

        qtyInput.value = Number(qtyInput.value) - 1;

    }

});

// ===========================
// WEIGHT SELECTION
// ===========================

const weightButtons = document.querySelectorAll(".weights button");

const price = document.querySelector(".product-info h2");

weightButtons.forEach(button => {

    button.addEventListener("click", () => {

        weightButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const weight = button.innerText;

        if (weight === "250 g") {

            price.innerHTML = "₹90";

        }

        else if (weight === "500 g") {

            price.innerHTML = "₹170";

        }

        else {

            price.innerHTML = "₹320";

        }

    });

});

// ===========================
// ADD TO CART
// ===========================

const cartBtn = document.querySelector(".cart-btn");

cartBtn.addEventListener("click", () => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = {

        id: 1,

        name: document.querySelector(".product-info h1").innerText,

        image: mainImage.src,

        price: price.innerText,

        quantity: Number(qtyInput.value)

    };

    const existing = cart.find(item => item.name === product.name);

    if (existing) {

        existing.quantity += product.quantity;

    } else {

        cart.push(product);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart successfully!");

});

// ===========================
// BUY NOW
// ===========================

const buyBtn = document.querySelector(".buy-btn");

buyBtn.addEventListener("click", () => {

    const cart = [];

    cart.push({

        id: 1,

        name: document.querySelector(".product-info h1").innerText,

        image: mainImage.src,

        price: price.innerText,

        quantity: Number(qtyInput.value)

    });

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "checkout.html";

});

// ===========================
// IMAGE ZOOM
// ===========================

mainImage.addEventListener("mousemove", (e) => {

    mainImage.style.transform = "scale(1.2)";

});

mainImage.addEventListener("mouseleave", () => {

    mainImage.style.transform = "scale(1)";

});

// ===========================
// STOCK STATUS
// ===========================

const stock = document.querySelector(".stock");

stock.innerHTML = "<i class='fa-solid fa-circle-check'></i> In Stock";

// ===========================
// RELATED PRODUCTS (Demo)
// ===========================

console.log("Related products can be loaded dynamically later.");

// ===========================
// PAGE LOADED
// ===========================

console.log("Product Details Loaded Successfully");