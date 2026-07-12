import { db } from "./firebase.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Dashboard
function loadDashboard() {

    // Products
    onValue(ref(db, "products"), (snapshot) => {

        let totalProducts = 0;

        if (snapshot.exists()) {
            totalProducts = Object.keys(snapshot.val()).length;
        }

        document.getElementById("products").textContent = totalProducts;

    });

    // Users
    onValue(ref(db, "users"), (snapshot) => {

        let totalUsers = 0;

        if (snapshot.exists()) {
            totalUsers = Object.keys(snapshot.val()).length;
        }

        document.getElementById("customers").textContent = totalUsers;

    });

    // Orders
    onValue(ref(db, "orders"), (snapshot) => {

        let totalOrders = 0;
        let revenue = 0;

        const tbody = document.getElementById("recentOrders");

        tbody.innerHTML = "";

        if (snapshot.exists()) {

            const orders = snapshot.val();

            totalOrders = Object.keys(orders).length;

            const orderArray = Object.entries(orders);

            // Newest orders first
            orderArray.reverse();

            orderArray.forEach(([id, order], index) => {

                revenue += Number(order.total || 0);

                if (index < 5) {

                    tbody.innerHTML += `
                        <tr>
                            <td>${id}</td>
                            <td>${order.customerName}</td>
                            <td>${order.status}</td>
                            <td>₹${order.total}</td>
                        </tr>
                    `;

                }

            });

        } else {

            tbody.innerHTML = `
                <tr>
                    <td colspan="4">No Orders Found</td>
                </tr>
            `;

        }

        document.getElementById("orders").textContent = totalOrders;
        document.getElementById("revenue").textContent = "₹" + revenue.toLocaleString();

    });

}

loadDashboard();