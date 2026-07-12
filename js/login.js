import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        localStorage.setItem("currentUser", JSON.stringify({
            uid: user.uid,
            name: user.displayName,
            email: user.email
        }));

        alert("Login Successful!");

        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);

    }

});