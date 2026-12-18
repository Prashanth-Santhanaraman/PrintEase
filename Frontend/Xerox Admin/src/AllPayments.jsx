import { useEffect, useState } from "react";
import axios from "axios";

export default function AllPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    axios.get("/api/payment/all", { withCredentials: true })
      .then(res => setPayments(res.data.payments))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = { paid: "#22c55e", created: "#f59e0b", failed: "#ef4444" };

  const filtered = filter === "all" ? payments : payments.filter(p => p.status === filter);
  const total = payments.filter(p => p.status === "paid").reduce((s, p) => s + p.amount, 0);

  return (
    <div style={{ padding: "2rem", color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>All Payments</h1>
        <div style={{
          background: "rgba(0,188,212,0.1)", border: "1px solid rgba(0,188,212,0.3)",
          borderRadius: "0.75rem", padding: "0.75rem 1.25rem"
        }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>Total Collected: </span>
          <span style={{ color: "#00bcd4", fontWeight: 700, fontSize: "1.1rem" }}>₹{(total / 100).toFixed(2)}</span>
        </div>
      </div>

      {/* Filter Pills */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", overflowX: "auto" }}>
        {["all", "paid", "created", "failed"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "0.4rem 1rem", borderRadius: "999px", cursor: "pointer",
            border: filter === f ? "1px solid #00bcd4" : "1px solid rgba(255,255,255,0.15)",
            background: filter === f ? "rgba(0,188,212,0.15)" : "transparent",
            color: filter === f ? "#00bcd4" : "rgba(255,255,255,0.5)",
            fontWeight: filter === f ? 600 : 400, whiteSpace: "nowrap"
          }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: "rgba(255,255,255,0.4)" }}>Loading...</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                {["User", "Email", "Order ID", "Amount", "Status", "Date"].map(h => (
                  <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td style={{ padding: "0.75rem 1rem" }}>{p.userId?.name || "—"}</td>
                  <td style={{ padding: "0.75rem 1rem", color: "rgba(255,255,255,0.5)" }}>{p.userId?.email || "—"}</td>
                  <td style={{ padding: "0.75rem 1rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>{p.orderId}</td>
                  <td style={{ padding: "0.75rem 1rem", color: "#00bcd4", fontWeight: 600 }}>₹{(p.amount / 100).toFixed(2)}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{
                      padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.75rem",
                      background: `${statusColor[p.status]}22`, color: statusColor[p.status],
                      border: `1px solid ${statusColor[p.status]}44`
                    }}>{p.status.toUpperCase()}</span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", color: "rgba(255,255,255,0.4)", fontSize: "0.8rem" }}>
                    {new Date(p.createdAt).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", padding: "1rem" }}>No records found.</p>}
        </div>
      )}
    </div>
  );
}