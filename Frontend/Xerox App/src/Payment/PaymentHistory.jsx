import { useEffect, useState } from "react";
import axios from "axios";

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/payment/history", { withCredentials: true })
      .then(res => setPayments(res.data.payments))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = { paid: "#22c55e", created: "#f59e0b", failed: "#ef4444" };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", padding: "2rem", color: "#fff" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        Payment History
      </h1>

      {loading ? (
        <p style={{ color: "rgba(255,255,255,0.4)" }}>Loading...</p>
      ) : payments.length === 0 ? (
        <p style={{ color: "rgba(255,255,255,0.4)" }}>No payments yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {payments.map(p => (
            <div key={p._id} style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderRadius: "1rem", padding: "1.25rem",
              display: "flex", justifyContent: "space-between",
              alignItems: "center", flexWrap: "wrap", gap: "0.75rem"
            }}>
              <div>
                <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                  {p.printJobRef?.title || "Print Job"}
                </p>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
                  {p.orderId}
                </p>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>
                  {new Date(p.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "#00bcd4" }}>
                  ₹{(p.amount / 100).toFixed(2)}
                </p>
                <span style={{
                  fontSize: "0.75rem", padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  background: `${statusColor[p.status]}22`,
                  color: statusColor[p.status],
                  border: `1px solid ${statusColor[p.status]}44`
                }}>
                  {p.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}