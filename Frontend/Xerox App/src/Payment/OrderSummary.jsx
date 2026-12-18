import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OrderSummary({ order, onClose }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    setLoading(true);
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert("Failed to load Razorpay. Check your internet connection.");
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post(
        "/api/payment/create-order",
        { amount: order.amount * 100, printJobId: order._id }, // convert ₹ to paise
        { withCredentials: true }
      );

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "PrintEase",
        description: `Print Job - ${order.title || "Xerox Order"}`,
        order_id: data.orderId,
        handler: async (response) => {
          try {
            await axios.post("/api/payment/verify", response, { withCredentials: true });
            navigate("/payment-success", { state: { orderId: data.orderId, amount: order.amount } });
          } catch {
            navigate("/payment-failure", { state: { orderId: data.orderId } });
          }
        },
        prefill: { name: order.userName || "", email: order.userEmail || "" },
        theme: { color: "#00bcd4" },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        navigate("/payment-failure", { state: { orderId: data.orderId } });
      });
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Could not initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 50,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.15)",
        backdropFilter: "blur(20px)",
        borderRadius: "1.25rem",
        padding: "2rem",
        width: "100%", maxWidth: "420px",
        color: "#fff"
      }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>
          Order Summary
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
          <Row label="Job Title" value={order.title || "Xerox Print Job"} />
          <Row label="Pages" value={order.pages || "—"} />
          <Row label="Copies" value={order.copies || "—"} />
          <Row label="Print Type" value={order.printType || "B&W"} />
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "0.75rem" }}>
            <Row label="Total Amount" value={`₹${order.amount}`} highlight />
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "0.75rem",
            borderRadius: "0.75rem", border: "1px solid rgba(255,255,255,0.2)",
            background: "transparent", color: "#fff", cursor: "pointer"
          }}>
            Cancel
          </button>
          <button onClick={handlePayment} disabled={loading} style={{
            flex: 2, padding: "0.75rem",
            borderRadius: "0.75rem", border: "none",
            background: "linear-gradient(135deg, #00bcd4, #0097a7)",
            color: "#fff", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1
          }}>
            {loading ? "Initiating..." : `Pay ₹${order.amount}`}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, highlight }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>{label}</span>
      <span style={{
        fontWeight: highlight ? 700 : 400,
        color: highlight ? "#00bcd4" : "#fff",
        fontSize: highlight ? "1.1rem" : "0.95rem"
      }}>{value}</span>
    </div>
  );
}