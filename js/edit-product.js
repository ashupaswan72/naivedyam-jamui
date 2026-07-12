import { db } from "./firebase.js";

import {
    ref,
    get,
    update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Get Product ID
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const form = document.getElementById("editProductForm");

// Load Product
async function loadProduct() {

    try {

        const snapshot = await get(ref(db, "products/" + id));

        if (!snapshot.exists()) {

            alert("Product Not Found");

            window.location.href = "products.html";

            return;

        }

        const product = snapshot.val();

        document.getElementById("name").value = product.name;
        document.getElementById("category").value = product.category;
        document.getElementById("price").value = product.price;
        document.getElementById("stock").value = product.stock;
        document.getElementById("image").value = product.image;

    } catch (error) {

        console.log(error);

    }

}

loadProduct();

// Update Product
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        await update(ref(db, "products/" + id), {

            name: document.getElementById("name").value.trim(),

            category: document.getElementById("category").value.trim(),

            price: Number(document.getElementById("price").value),

            stock: Number(document.getElementById("stock").value),

            image: document.getElementById("image").value.trim()

        });

        alert("Product Updated Successfully!");

        window.location.href = "products.html";

    } catch (error) {

        console.log(error);

        alert(error.message);

    }

});