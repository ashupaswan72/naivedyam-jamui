import { db } from "./firebase.js";

import {
    ref,
    onValue,
    update,
    remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const table = document.getElementById("orderTable");

// Load Orders
function loadOrders() {

    const ordersRef = ref(db, "orders");

    onValue(ordersRef, (snapshot) => {

        table.innerHTML = "";

        if (!snapshot.exists()) {

            table.innerHTML = `
                <tr>
                    <td colspan="7">No Orders Found</td>
                </tr>
            `;

            return;
        }

        const orders = snapshot.val();

        Object.keys(orders).reverse().forEach((id) => {

            const order = orders[id];

            table.innerHTML += `
                <tr>

                    <td>${id}</td>

                    <td>${order.customerName || "-"}</td>

                    <td>${order.phone || "-"}</td>

                    <td>₹${order.total || 0}</td>

                    <td>
                        <select onchange="changeStatus('${id}', this.value)">
                            <option value="Pending" ${order.status==="Pending"?"selected":""}>Pending</option>
                            <option value="Processing" ${order.status==="Processing"?"selected":""}>Processing</option>
                            <option value="Delivered" ${order.status==="Delivered"?"selected":""}>Delivered</option>
                            <option value="Cancelled" ${order.status==="Cancelled"?"selected":""}>Cancelled</option>
                        </select>
                    </td>

                    <td>

                        <button class="btn btn-view"
                            onclick="viewOrder('${id}')">
                            View
                        </button>

                        <button class="btn btn-delete"
                            onclick="deleteOrder('${id}')">
                            Delete
                        </button>

                    </td>

                </tr>
            `;
        });

    });

}

// Change Order Status
window.changeStatus = async (id, status) => {

    try {

        await update(ref(db, "orders/" + id), {
            status: status
        });

        alert("Order status updated.");

    } catch (error) {

        alert(error.message);

    }

};

// Delete Order
window.deleteOrder = async (id) => {

    if (!confirm("Delete this order?")) return;

    try {

        await remove(ref(db, "orders/" + id));

        alert("Order deleted successfully.");

    } catch (error) {

        alert(error.message);

    }

};

// View Order
window.viewOrder = (id) => {

    window.location.href = "order-details.html?id=" + id;

};

// Start
loadOrders();