/* ==========================================
   NAIVEDYAM
   checkout.js
========================================== */

const cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");

let subTotalPrice = 0;

// ==============================
// LOAD ORDER SUMMARY
// ==============================

function loadCheckout() {

    checkoutItems.innerHTML = "";
    subTotalPrice = 0;

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p style="text-align:center;padding:20px;">
                Your cart is empty.
            </p>
        `;

        subtotal.innerText = "₹0";
        total.innerText = "₹50";

        return;
    }

    cart.forEach(item => {

        const price = Number(item.price.replace("₹", ""));

        const itemTotal = price * item.quantity;

        subTotalPrice += itemTotal;

        checkoutItems.innerHTML += `

        <div class="summary-item">

            <div style="display:flex;align-items:center;gap:15px;">

                <img src="${item.image}" alt="${item.name}">

                <div>

                    <h4>${item.name}</h4>

                    <small>Qty : ${item.quantity}</small>

                </div>

            </div>

            <strong>₹${itemTotal}</strong>

        </div>

        `;

    });

    subtotal.innerText = "₹" + subTotalPrice;

    total.innerText = "₹" + (subTotalPrice + 50);

}

loadCheckout();


// ==============================
// PLACE ORDER
// ==============================

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("🎉 Order Placed Successfully!\nThank you for shopping with NAIVEDYAM.");

    // Clear Cart

    localStorage.removeItem("cart");

    // Redirect

    window.location.href = "order-success.html";

});