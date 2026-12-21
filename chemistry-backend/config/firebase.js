
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

const path = require("path");

const serviceAccountPath = path.resolve(
    __dirname,
    "..",
    process.env.FIREBASE_SERVICE_ACCOUNT
);

const serviceAccount = require(serviceAccountPath);

// Initialize Firebase
const firebaseApp = initializeApp({
    credential: cert(serviceAccount)
});

// Connect to Firestore
const db = getFirestore(firebaseApp);

console.log("Firebase Admin initialized successfully!");

module.exports = db;
