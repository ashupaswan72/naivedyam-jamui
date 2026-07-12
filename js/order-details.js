import { db } from "./firebase.js";

import {
    ref,
    get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

async function loadOrder() {

    try {

        const snapshot = await get(ref(db, "orders/" + orderId));

        if (!snapshot.exists()) {

            alert("Order Not Found");

            window.location.href = "orders.html";

            return;

        }

        const order = snapshot.val();

        document.getElementById("customerName").textContent = order.customerName || "";
        document.getElementById("email").textContent = order.email || "";
        document.getElementById("phone").textContent = order.phone || "";
        document.getElementById("address").textContent = order.address || "";
        document.getElementById("paymentMethod").textContent = order.paymentMethod || "";
        document.getElementById("status").textContent = order.status || "";
        document.getElementById("total").textContent = order.total || 0;

        const table = document.getElementById("productTable");

        table.innerHTML = "";

        if (order.items) {

            order.items.forEach((item) => {

                const subtotal = item.price * item.quantity;

                table.innerHTML += `
                <tr>

                    <td>
                        <img src="${item.image}" width="60">
                    </td>

                    <td>${item.name}</td>

                    <td>₹${item.price}</td>

                    <td>${item.quantity}</td>

                    <td>₹${subtotal}</td>

                </tr>
                `;

            });

        }

    } catch (error) {

        console.error(error);

    }

}

loadOrder();