import { db } from "./firebase.js";

import {
    ref,
    push,
    set
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const form = document.getElementById("productForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const category = document.getElementById("category").value.trim();
    const price = Number(document.getElementById("price").value);
    const stock = Number(document.getElementById("stock").value);
    const image = document.getElementById("image").value.trim();

    try {

        // Create a new product ID
        const newProductRef = push(ref(db, "products"));

        await set(newProductRef, {
            name,
            category,
            price,
            stock,
            image,
            createdAt: Date.now()
        });

        alert("Product Added Successfully!");

        form.reset();

        window.location.href = "products.html";

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

});