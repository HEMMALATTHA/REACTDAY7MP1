import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={styles.container}>
      <section style={styles.card}>
        <h1 style={styles.title}>Click Counter</h1>

        <p style={styles.value}>{count}</p>

        <button onClick={() => setCount(count + 1)} style={styles.button}>
          Click Me
        </button>
      </section>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100dvh",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg,#fdfbfb,#ebedee)",
  },
  card: {
    width: "min(90vw, 400px)",
    background: "#fff",
    borderRadius: "1.25rem",
    boxShadow: "0 8px 20px rgba(0,0,0,.08)",
    padding: "2rem",
    textAlign: "center",
  },
  title: { marginBottom: "1.25rem", fontSize: "1.5rem" },
  value: {
    fontSize: "3rem",
    fontWeight: "bold",
    margin: "1rem 0",
  },
  button: {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    borderRadius: "0.75rem",
    border: "none",
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};
