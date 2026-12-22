
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const path = require("path");

let serviceAccount;

// Vercel production
if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(
        process.env.FIREBASE_SERVICE_ACCOUNT_JSON
    );

    console.log("Using Firebase credentials from environment variables.");
}
// Local development
else if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccountPath = path.resolve(
        __dirname,
        "..",
        process.env.FIREBASE_SERVICE_ACCOUNT
    );

    serviceAccount = require(serviceAccountPath);

    console.log("Using local Firebase service account.");
}
else {
    throw new Error("Firebase service account credentials are missing.");
}

// Initialize Firebase
const firebaseApp = initializeApp({
    credential: cert(serviceAccount)
});

// Connect to Firestore
const db = getFirestore(firebaseApp);

console.log("Firebase Admin initialized successfully!");

module.exports = db;
