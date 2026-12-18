import { useEffect, useState } from "react";
import axios from "axios";

export default function AllPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/payment/all", {
        withCredentials: true,
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setPayments(res.data.payments || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = {
    paid: "#22c55e",
    created: "#f59e0b",
    failed: "#ef4444",
  };

  const filtered =
    filter === "all" ? payments : payments.filter((p) => p.status === filter);
  const total = payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">All Payments</h1>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3">
          <span className="text-sm text-slate-600">Total Collected: </span>
          <span className="text-lg font-bold text-indigo-700">
            ₹{(total / 100).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {["all", "paid", "created", "failed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              filter === f
                ? "border-indigo-600 bg-indigo-50 font-semibold text-indigo-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-slate-500">Loading...</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["User", "Email", "Order ID", "Amount", "Status", "Date"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 font-semibold text-slate-600"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p._id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {p.userId?.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {p.userId?.email || "—"}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">
                    {p.orderId}
                  </td>
                  <td className="px-4 py-3 font-semibold text-indigo-700">
                    ₹{(p.amount / 100).toFixed(2)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      style={{
                        padding: "0.2rem 0.6rem",
                        borderRadius: "999px",
                        fontSize: "0.75rem",
                        background: `${statusColor[p.status]}22`,
                        color: statusColor[p.status],
                        border: `1px solid ${statusColor[p.status]}44`,
                      }}
                    >
                      {p.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {new Date(p.createdAt).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-4 text-center text-slate-500">No records found.</p>
          )}
        </div>
      )}
    </div>
  );
}
