import React, { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function AuthCard({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setError("");
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const userRef = doc(db, "users", res.user.uid);
      await setDoc(userRef, { count: 0, email: res.user.email });
      onLogin(res.user);
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered. Please log in.");
      } else {
        setError(err.message);
      }
    }
  };

  const handleLogin = async () => {
    setError("");
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      onLogin(res.user);
    } catch (err) {
      if (err.code === "auth/user-not-found") {
        setError("No account found with this email. Please register.");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Try again.");
      } else {
        setError(err.message);
      }
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Welcome!</h2>
      {error && <p style={styles.error}>{error}</p>}
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
      <div>
        <button style={styles.button} onClick={handleRegister}>Register</button>
        <button style={styles.button} onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

// styles
const styles = {
  card: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
    width: "300px",
    textAlign: "center",
  },
  title: { marginBottom: "1rem", color: "#e91e63" },
  input: { width: "100%", padding: "0.5rem", margin: "0.5rem 0", borderRadius: "0.5rem", border: "1px solid #ccc" },
  button: { margin: "0.5rem 0.25rem", padding: "0.5rem 1rem", borderRadius: "0.5rem", border: "none", background: "#e91e63", color: "#fff", cursor: "pointer" },
  error: { color: "red", marginBottom: "0.5rem" }
};
