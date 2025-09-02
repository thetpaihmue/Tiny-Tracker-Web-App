import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function Dashboard({ user }) {
  const [clickCount, setClickCount] = useState(0);
  const [backendInfo, setBackendInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch("https://backend-925570228554.us-central1.run.app/userinfo", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setBackendInfo(data);
        setClickCount(data.count);
      } catch (err) {
        console.error(err);
        setError("Error fetching backend data.");
      }
    };
    fetchData();
  }, [user]);

  const handleClick = async () => {
    try {
      const token = await user.getIdToken();
      const res = await fetch("https://backend-925570228554.us-central1.run.app/click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setClickCount(data.count);
    } catch (err) {
      console.error(err);
      setError("Failed to update click count via backend.");
    }
  };

  const handleLogout = async () => await signOut(auth);

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Hello, {user.email}!</h2>
      {error && <p style={styles.error}>{error}</p>}
      <p>Your click count: {clickCount}</p>
      <button style={styles.button} onClick={handleClick}>
        Click me!
      </button>
      <button style={styles.button} onClick={handleLogout}>
        Logout
      </button>

      {backendInfo && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Backend Info</h3>
          <p>UID: {backendInfo.uid}</p>
          <p>Email: {backendInfo.email}</p>
        </div>
      )}
    </div>
  );
}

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
  button: {
    margin: "0.5rem 0.25rem",
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
    border: "none",
    background: "#e91e63",
    color: "#fff",
    cursor: "pointer",
  },
  error: { color: "red", marginBottom: "0.5rem" },
};
