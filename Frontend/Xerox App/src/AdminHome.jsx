import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Loading from "./Loading";

function Icon({ name, className = "h-5 w-5" }) {
  const paths = {
    orders: (
      <>
        <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
        <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h7" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16.5 9" />
      </>
    ),
    rupee: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 8h7M8.5 11h7M10 8c4 0 4 5 0 5l5 4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function AdminHome() {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [documents, setDocuments] = useState([]);
  const [pricing, setPricing] = useState({ blackAndWhite: 2, color: 5 });
  const [isSavingPricing, setIsSavingPricing] = useState(false);
  const [pricingStatus, setPricingStatus] = useState({ type: "", text: "" });
  const [walletUsers, setWalletUsers] = useState([]);
  const [selectedWalletUser, setSelectedWalletUser] = useState("");
  const [walletAmount, setWalletAmount] = useState("");
  const [isRechargingWallet, setIsRechargingWallet] = useState(false);
  const [walletStatus, setWalletStatus] = useState({ type: "", text: "" });
  const [completingId, setCompletingId] = useState(null);
  const [orderFilter, setOrderFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: { Authorization: `${token}` },
      })
      .then((res) => {
        setUsername(res.data.userInfo.name);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });

    axios
      .get("http://localhost:4000/api/admin/xerox/getAllDocumentDetails", {
        headers: { Authorization: `${token}` },
      })
      .then((res) => setDocuments(res.data.allDocuments || []))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:4000/api/admin/xerox/pricing", {
        headers: { Authorization: `${token}` },
      })
      .then((res) => setPricing(res.data.pricing))
      .catch((err) => {
        console.error(err);
        setPricingStatus({
          type: "error",
          text: "Could not load print pricing.",
        });
      });

    axios
      .get("http://localhost:4000/api/admin/xerox/wallet/users", {
        headers: { Authorization: `${token}` },
      })
      .then((res) => setWalletUsers(res.data.users || []))
      .catch((err) => {
        console.error(err);
        setWalletStatus({
          type: "error",
          text: "Could not load customers.",
        });
      });
  }, []);

  const handlePricingChange = (event) => {
    const { name, value } = event.target;
    setPricing((current) => ({ ...current, [name]: value }));
    setPricingStatus({ type: "", text: "" });
  };

  const handleSavePricing = async (event) => {
    event.preventDefault();
    setIsSavingPricing(true);
    setPricingStatus({ type: "", text: "" });

    try {
      const { data } = await axios.put(
        "http://localhost:4000/api/admin/xerox/pricing",
        {
          blackAndWhite: Number(pricing.blackAndWhite),
          color: Number(pricing.color),
        },
        { headers: { Authorization: `${localStorage.getItem("token")}` } }
      );
      setPricing(data.pricing);
      setPricingStatus({
        type: "success",
        text: "Pricing saved successfully.",
      });
    } catch (error) {
      console.error(error);
      setPricingStatus({
        type: "error",
        text: error.response?.data?.message || "Could not save print pricing.",
      });
    } finally {
      setIsSavingPricing(false);
    }
  };

  const handleRechargeWallet = async (event) => {
    event.preventDefault();
    setIsRechargingWallet(true);
    setWalletStatus({ type: "", text: "" });

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/admin/xerox/wallet/recharge",
        {
          userId: selectedWalletUser,
          amount: Number(walletAmount),
        },
        { headers: { Authorization: `${localStorage.getItem("token")}` } }
      );
      setWalletUsers((currentUsers) =>
        currentUsers.map((user) =>
          user._id === data.user._id
            ? { ...user, wallet: data.user.wallet }
            : user
        )
      );
      setWalletAmount("");
      setWalletStatus({
        type: "success",
        text: `₹${Number(walletAmount).toFixed(2)} added to ${data.user.name}'s wallet.`,
      });
    } catch (error) {
      console.error(error);
      setWalletStatus({
        type: "error",
        text:
          error.response?.data?.message || "Could not recharge the wallet.",
      });
    } finally {
      setIsRechargingWallet(false);
    }
  };

  const handleMarkComplete = (docId) => {
    setCompletingId(docId);
    axios
      .put(
        "http://localhost:4000/api/admin/xerox/markAsComplete",
        { id: docId },
        { headers: { Authorization: `${localStorage.getItem("token")}` } }
      )
      .then(() => {
        setDocuments((prev) =>
          prev.map((doc) =>
            doc.documentGdriveId === docId
              ? { ...doc, isPrintCompleted: true }
              : doc
          )
        );
      })
      .catch((err) => console.error(err))
      .finally(() => setCompletingId(null));
  };

  const handleMarkDelivered = (docId) => {
    setCompletingId(docId);
    axios
      .put(
        "http://localhost:4000/api/admin/xerox/markAsDelivered",
        { id: docId },
        { headers: { Authorization: `${localStorage.getItem("token")}` } }
      )
      .then(() => {
        setDocuments((prev) =>
          prev.map((doc) =>
            doc.documentGdriveId === docId
              ? { ...doc, isDelivered: true }
              : doc
          )
        );
      })
      .catch((err) => console.error(err))
      .finally(() => setCompletingId(null));
  };

  const stats = useMemo(() => {
    const total = documents.length;
    const delivered = documents.filter((doc) => doc.isDelivered).length;
    const printed = documents.filter(
      (doc) => doc.isPrintCompleted && !doc.isDelivered
    ).length;
    return { total, printed, delivered, pending: total - printed - delivered };
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      if (orderFilter === "pending" && doc.isPrintCompleted) return false;
      if (
        orderFilter === "printed" &&
        (!doc.isPrintCompleted || doc.isDelivered)
      ) return false;
      if (orderFilter === "delivered" && !doc.isDelivered) return false;
      if (!query) return true;
      return (
        String(doc.orderId || "").toLowerCase().includes(query) ||
        String(doc.title || "").toLowerCase().includes(query) ||
        String(doc.description || "").toLowerCase().includes(query) ||
        String(doc.userName || "").toLowerCase().includes(query) ||
        String(doc.userEmail || "").toLowerCase().includes(query) ||
        String(doc.userPhone || "").toLowerCase().includes(query)
      );
    });
  }, [documents, orderFilter, searchQuery]);

  if (isLoading) return <Loading />;

  const statCards = [
    {
      label: "Total orders",
      value: stats.total,
      note: "All print requests",
      icon: "orders",
      iconClass: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Pending",
      value: stats.pending,
      note: "Needs fulfillment",
      icon: "clock",
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      label: "Printed",
      value: stats.printed,
      note: "Printed, not yet delivered",
      icon: "check",
      iconClass: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Delivered",
      value: stats.delivered,
      note: "Received by customer",
      icon: "check",
      iconClass: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <main className="min-h-[calc(100vh-65px)] bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Admin dashboard
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Hello, {username || "Admin"}
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage print pricing and customer orders from one place.
            </p>
          </div>
          <Link
            to="/admin/payments"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-700"
          >
            <Icon name="rupee" className="h-4 w-4" />
            View payments
          </Link>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Order summary">
          {statCards.map((card) => (
            <article
              key={card.label}
              className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="mt-1 text-3xl font-bold text-slate-950">{card.value}</p>
                <p className="mt-1 text-xs text-slate-400">{card.note}</p>
              </div>
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconClass}`}>
                <Icon name={card.icon} className="h-5 w-5" />
              </span>
            </article>
          ))}
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
          <form onSubmit={handleSavePricing}>
            <div className="grid lg:grid-cols-[240px_1fr]">
              <div className="border-b border-slate-100 bg-slate-950 px-6 py-6 lg:border-b-0 lg:border-r lg:border-slate-800">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Icon name="rupee" className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-white">Print pricing</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Set the rate per page for customer estimates and payments.
                </p>
              </div>

              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                      Black &amp; white
                    </span>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">₹</span>
                      <input
                        name="blackAndWhite"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={pricing.blackAndWhite}
                        onChange={handlePricingChange}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-20 text-slate-950 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                        per page
                      </span>
                    </div>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">Color</span>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">₹</span>
                      <input
                        name="color"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={pricing.color}
                        onChange={handlePricingChange}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-20 text-slate-950 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                        per page
                      </span>
                    </div>
                  </label>
                </div>

                <div className="mt-5 flex min-h-11 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    role="status"
                    className={`text-sm font-medium ${
                      pricingStatus.type === "error"
                        ? "text-rose-600"
                        : pricingStatus.type === "success"
                          ? "text-emerald-600"
                          : "text-slate-400"
                    }`}
                  >
                    {pricingStatus.text || "Changes are applied after saving."}
                  </p>
                  <button
                    type="submit"
                    disabled={isSavingPricing}
                    className="h-11 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSavingPricing ? "Saving..." : "Save pricing"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
          <form onSubmit={handleRechargeWallet}>
            <div className="grid lg:grid-cols-[240px_1fr]">
              <div className="border-b border-slate-100 bg-slate-950 px-6 py-6 lg:border-b-0 lg:border-r lg:border-slate-800">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Icon name="rupee" className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-white">
                  Cash wallet recharge
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Collect cash at the shop before adding funds to a customer's
                  wallet.
                </p>
              </div>

              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                      Customer
                    </span>
                    <select
                      required
                      value={selectedWalletUser}
                      onChange={(event) =>
                        setSelectedWalletUser(event.target.value)
                      }
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                      <option value="" disabled>
                        Select a customer
                      </option>
                      {walletUsers.map((user) => (
                        <option key={user._id} value={user._id}>
                          {user.name} — {user.email} (Balance: ₹{user.wallet})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                      Cash received (₹)
                    </span>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      value={walletAmount}
                      onChange={(event) => setWalletAmount(event.target.value)}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </label>
                </div>

                <div className="mt-5 flex min-h-11 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    role="status"
                    className={`text-sm font-medium ${
                      walletStatus.type === "error"
                        ? "text-rose-600"
                        : walletStatus.type === "success"
                          ? "text-emerald-600"
                          : "text-slate-400"
                    }`}
                  >
                    {walletStatus.text ||
                      "Confirm cash has been received before recharging."}
                  </p>
                  <button
                    type="submit"
                    disabled={isRechargingWallet || walletUsers.length === 0}
                    className="h-11 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isRechargingWallet ? "Adding cash..." : "Add to wallet"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-950">Print orders</h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredDocuments.length} of {documents.length} orders shown
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Icon
                  name="search"
                  className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 sm:w-64"
                />
              </div>
              <div className="flex rounded-xl border border-slate-200 bg-white p-1">
                {[
                  { id: "all", label: "All" },
                  { id: "pending", label: "Pending" },
                  { id: "printed", label: "Printed" },
                  { id: "delivered", label: "Delivered" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setOrderFilter(tab.id)}
                    className={`h-9 rounded-lg px-3 text-sm font-semibold transition ${
                      orderFilter === tab.id
                        ? "bg-slate-950 text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredDocuments.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredDocuments.map((document) => (
                <article
                  key={document._id || document.orderId}
                  className="group flex min-h-64 flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-[0_14px_40px_rgba(79,70,229,0.08)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
                      #{document.orderId || "—"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        document.isDelivered
                          ? "bg-emerald-50 text-emerald-700"
                          : document.isPrintCompleted
                            ? "bg-indigo-50 text-indigo-700"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          document.isDelivered
                            ? "bg-emerald-500"
                            : document.isPrintCompleted
                              ? "bg-indigo-500"
                              : "bg-amber-500"
                        }`}
                      />
                      {document.isDelivered
                        ? "Delivered"
                        : document.isPrintCompleted
                          ? "Printed"
                          : "Pending"}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="line-clamp-1 text-base font-bold text-slate-950">
                      {document.title || "Untitled document"}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                      {document.description || "No description provided."}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-2">
                    <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
                      {document.copies || 0} copies
                    </span>
                    <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
                      {document.printSides || "Not specified"}
                    </span>
                  </div>

                  <div className="mt-4 space-y-1 border-t border-slate-100 pt-4 text-sm">
                    <p className="font-semibold text-slate-700">
                      {document.userName || "Customer"}
                    </p>
                    <a
                      href={`mailto:${document.userEmail || ""}`}
                      className="block truncate text-indigo-600 hover:text-indigo-700"
                    >
                      {document.userEmail || "Email not available"}
                    </a>
                    {document.userPhone ? (
                      <a
                        href={`tel:${document.userPhone}`}
                        className="block text-indigo-600 hover:text-indigo-700"
                      >
                        {document.userPhone}
                      </a>
                    ) : (
                      <p className="text-slate-400">Phone not available</p>
                    )}
                  </div>

                  {document.documentGdriveId && (
                    <div className="mt-auto pt-5">
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`https://drive.google.com/file/d/${document.documentGdriveId}/view?usp=drivesdk`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <Icon name="eye" className="h-4 w-4" />
                          View
                        </a>
                        <a
                          href={`https://drive.google.com/uc?id=${document.documentGdriveId}&export=download`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <Icon name="download" className="h-4 w-4" />
                          Download
                        </a>
                      </div>

                      <button
                        type="button"
                        disabled={
                          document.isDelivered ||
                          completingId === document.documentGdriveId
                        }
                        onClick={() =>
                          document.isPrintCompleted
                            ? handleMarkDelivered(document.documentGdriveId)
                            : handleMarkComplete(document.documentGdriveId)
                        }
                        className={`mt-2 h-11 w-full rounded-xl text-sm font-semibold transition ${
                          document.isDelivered
                            ? "cursor-default bg-emerald-50 text-emerald-700"
                            : "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        }`}
                      >
                        {document.isDelivered
                          ? "Delivered"
                          : completingId === document.documentGdriveId
                            ? "Updating order..."
                            : document.isPrintCompleted
                              ? "Mark as delivered"
                              : "Mark as printed"}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Icon name="orders" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-bold text-slate-900">No matching orders</h3>
              <p className="mt-1 text-sm text-slate-500">
                {documents.length === 0
                  ? "Incoming customer print orders will appear here."
                  : "Try adjusting your search or status filter."}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
