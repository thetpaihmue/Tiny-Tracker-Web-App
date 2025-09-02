require("dotenv").config({ path: ".env.local" });
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

// Initialize Firebase Admin with env variable
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();

const app = express();
app.use(cors());
app.use(express.json());

// Middleware to verify Firebase ID token
async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Missing token" });
  }
  const idToken = authHeader.split("Bearer ")[1];
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = decodedToken;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
}

// GET user info + click count
app.get("/userinfo", verifyToken, async (req, res) => {
  try {
    const userRef = db.collection("users").doc(req.user.uid);
    const docSnap = await userRef.get();
    const count = docSnap.exists ? docSnap.data().count || 0 : 0;
    res.json({
      uid: req.user.uid,
      email: req.user.email,
      count,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user info" });
  }
});

// POST /click to increment count
app.post("/click", verifyToken, async (req, res) => {
  try {
    const userRef = db.collection("users").doc(req.user.uid);
    await userRef.set(
      { count: admin.firestore.FieldValue.increment(1) },
      { merge: true }
    );
    const docSnap = await userRef.get();
    res.json({ count: docSnap.data().count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update click count" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
