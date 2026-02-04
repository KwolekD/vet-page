import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { db } from "./firebaseConfig.js";

export async function getAllServices() {
    const querySelector = await getDocs(collection(db, "services"));
    const services = [];
    querySelector.forEach((doc) => {
        const data = doc.data();
        services.push(data);
    });
    return services;
}

export async function getWorkingHours() {
    const querySelector = await getDocs(collection(db, "hours"));
    const hours = [];
    querySelector.forEach((doc) => {
        const data = doc.data();
        console.log(data);
        hours.push(data);
    });
    return hours;
}
