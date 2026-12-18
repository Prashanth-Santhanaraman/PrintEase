import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PaymentSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [count, setCount] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => setCount(c => c - 1), 1000);
    const redirect = setTimeout(() => navigate("/my-orders"), 5000);
    return () => { clearInterval(timer); clearTimeout(redirect); };
  }, [navigate]);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#0a0a0a"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(0,188,212,0.3)",
        backdropFilter: "blur(20px)",
        borderRadius: "1.5rem", padding: "3rem",
        textAlign: "center", color: "#fff", maxWidth: "400px", width: "90%"
      }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#00bcd4", marginBottom: "0.5rem" }}>
          Payment Successful!
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "0.5rem" }}>
          Your print job has been confirmed.
        </p>
        {state?.orderId && (
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", marginBottom: "1.5rem" }}>
            Order ID: {state.orderId}
          </p>
        )}
        {state?.amount && (
          <p style={{ fontSize: "1.2rem", fontWeight: 600, color: "#00bcd4", marginBottom: "1.5rem" }}>
            ₹{state.amount} paid
          </p>
        )}
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
          Redirecting to My Orders in {count}s...
        </p>
        <button onClick={() => navigate("/my-orders")} style={{
          padding: "0.75rem 2rem", borderRadius: "0.75rem", border: "none",
          background: "linear-gradient(135deg, #00bcd4, #0097a7)",
          color: "#fff", fontWeight: 700, cursor: "pointer"
        }}>
          View My Orders
        </button>
      </div>
    </div>
  );
}