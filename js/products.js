import { db } from "./firebase.js";

import {
    ref,
    onValue,
    remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const table = document.getElementById("productTable");

// Load Products
function loadProducts() {

    const productsRef = ref(db, "products");

    onValue(productsRef, (snapshot) => {

        table.innerHTML = "";

        if (!snapshot.exists()) {

            table.innerHTML = `
            <tr>
                <td colspan="6">No Products Found</td>
            </tr>
            `;
            return;
        }

        const products = snapshot.val();

        Object.keys(products).forEach((id) => {

            const product = products[id];

            table.innerHTML += `
            <tr>

                <td>
                    <img src="${product.image}" width="60" height="60">
                </td>

                <td>${product.name}</td>

                <td>${product.category}</td>

                <td>₹${product.price}</td>

                <td>${product.stock}</td>

                <td>

                    <button class="btn btn-edit"
                        onclick="editProduct('${id}')">
                        Edit
                    </button>

                    <button class="btn btn-delete"
                        onclick="deleteProduct('${id}')">
                        Delete
                    </button>

                </td>

            </tr>
            `;
        });

    });

}

// Delete Product
window.deleteProduct = async (id) => {

    const confirmDelete = confirm("Delete this product?");

    if (!confirmDelete) return;

    try {

        await remove(ref(db, "products/" + id));

        alert("Product Deleted Successfully");

    } catch (error) {

        alert(error.message);

    }

};

// Edit Product
window.editProduct = (id) => {

    window.location.href = "edit-product.html?id=" + id;

};

// Start Loading Products
loadProducts();