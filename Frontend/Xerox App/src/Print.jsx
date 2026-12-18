import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Print() {
  const [amount, setAmount] = useState("");
  const [pdfPages, setPdfPages] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [copiesCount, setCopiesCount] = useState("1");
  const [paperColor, setPaperColor] = useState("Black and White");
  const [paperSize, setPaperSize] = useState("A3");
  const [printSide, setPrintSide] = useState("Single Side Print");
  const [walletAmount, setWalletAmount] = useState("");
  const [contactDetails, setContactDetails] = useState({ email: "", phone: "" });
  const [contactLoaded, setContactLoaded] = useState(false);
  const [contactError, setContactError] = useState("");
  const [pricing, setPricing] = useState(null);
  const [pricingError, setPricingError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setWalletAmount(res.data.userInfo.wallet);
        setContactDetails({
          email: res.data.userInfo.email || "",
          phone: res.data.userInfo.phone || "",
        });
        setContactError("");
        console.log(res);
      })
      .catch((err) => {
        console.error(err);
        setContactError("Could not verify your contact details. Please try again.");
      })
      .finally(() => setContactLoaded(true));

    axios
      .get("http://localhost:4000/api/xerox/pricing", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setPricing(res.data.pricing);
        setPricingError("");
      })
      .catch((err) => {
        console.error(err);
        setPricingError("Could not load current print prices. Please try again.");
      });
  }, []);

  useEffect(() => {
    if (!pdfPages || !pricing) {
      setAmount("");
      return;
    }
    const pricePerPage =
      paperColor === "Black and White" ? pricing.blackAndWhite : pricing.color;
    setAmount(
      Math.round(pricePerPage * 100) *
        Number(pdfPages) *
        Number(copiesCount) /
        100
    );
  }, [pdfPages, copiesCount, paperColor, pricing]);

  // const calculateAmount = (e) => {
  //   e.preventDefault();
  //   const blankAndWhite = 2;
  //   const color = 5;
  //   let amount = 0;
  //   if (paperColor === "Black and White") {
  //     amount = blankAndWhite * pdfPages;
  //     amount = amount * Number(copiesCount);
  //   } else {
  //     amount = color * pdfPages;
  //     amount = amount * Number(copiesCount);
  //   }
  //   console.log(amount);
  //   setAmount(amount);
  //   // handleWalletAmountCheck();
  // };

  const payThroughWallet = (e) => {
    e.preventDefault();
    if (!contactLoaded || !hasLinkedContactDetails) {
      return;
    }
    
    setLoading(true);
    axios
      .post(
        "http://localhost:4000/api/xerox/deductAmountFromWallet",
        {
          pageCount: Number(pdfPages),
          copies: Number(copiesCount),
          paperColor,
        },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        setWalletAmount(res.data.wallet);
        handleSubmit();
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert(err.response?.data?.message || "Could not process wallet payment.");
      });
  };

  const hasLinkedContactDetails =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactDetails.email.trim()) &&
    /^\+?[0-9\s()-]{7,20}$/.test(contactDetails.phone.trim());

  const handleSubmit = () => {
    // e.preventDefault();
    const formData = new FormData();
    formData.append("file", selectedFile); // selectedFile is your file state
    formData.append("title", title);
    formData.append("description", description);
    formData.append("copies", copiesCount);
    formData.append("paperColor", paperColor);
    formData.append("paperSize", paperSize);
    formData.append("printSides", printSide);

    axios
      .post("http://localhost:4000/api/xerox/addNewDocumentDetails", formData, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        setLoading(false);
        alert("Successfully created your order!");
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        alert(err.response?.data?.message || "Could not create your print request.");
      });
  };

  const handlePDFPageCountAndAmount = (e) => {
    e.preventDefault();
    const fileInput = document.querySelector('input[type="file"]');
    if (!fileInput.files[0]) {
      alert("Please select a PDF file first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    setSelectedFile(fileInput.files[0]);
    axios
      .post("http://localhost:4000/api/xerox/getPDFPages", formData, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setPdfPages(res.data.numPages);
      })
      .catch((err) => console.error(err));

    // calculateAmount();
  };

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm font-semibold text-slate-700 shadow-xl shadow-slate-200/50">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-600" />
          Processing your order...
        </div>
      </main>
    );
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">NEW PRINT ORDER</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Let’s get it on paper.</h1>
        <p className="mt-3 max-w-2xl text-slate-500">Upload your PDF, choose your print settings, and review the total before you order.</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h2 className="font-bold text-slate-950">Print details</h2>
              <p className="text-sm text-slate-500">Tell us a little about this document.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="print-title" className="block text-sm font-semibold text-slate-700">Order title</label>
              <input
                id="print-title"
                type="text"
                className={fieldClass}
                placeholder="e.g. Project proposal"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="print-description" className="block text-sm font-semibold text-slate-700">Notes <span className="font-normal text-slate-400">(optional)</span></label>
              <textarea
                id="print-description"
                className={`${fieldClass} min-h-28 resize-y`}
                placeholder="Add any instructions for your order"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="print-file" className="block text-sm font-semibold text-slate-700">Your document</label>
              <label htmlFor="print-file" className="mt-2 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center transition hover:border-indigo-300 hover:bg-indigo-50/50">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="mt-3 text-sm font-semibold text-slate-800">
                  {selectedFile ? selectedFile.name : "Choose a PDF to upload"}
                </span>
                <span className="mt-1 text-xs text-slate-500">PDF files · Max size 10 MB</span>
                <input
                  id="print-file"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={handlePDFPageCountAndAmount}
                />
              </label>
              {pdfPages && (
                <p className="mt-2 text-sm font-medium text-emerald-700">{pdfPages} {Number(pdfPages) === 1 ? "page" : "pages"} detected</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="copies" className="block text-sm font-semibold text-slate-700">Number of copies</label>
                <select id="copies" value={copiesCount} className={fieldClass} onChange={(e) => setCopiesCount(e.target.value)}>
                  <option value={1}>1 copy</option>
                  <option value={2}>2 copies</option>
                  <option value={3}>3 copies</option>
                </select>
              </div>
              <div>
                <label htmlFor="paper-color" className="block text-sm font-semibold text-slate-700">Print color</label>
                <select id="paper-color" value={paperColor} className={fieldClass} onChange={(e) => setPaperColor(e.target.value)}>
                  <option value="Black and White">Black &amp; white</option>
                  <option value="Color">Color</option>
                </select>
              </div>
              <div>
                <label htmlFor="paper-size" className="block text-sm font-semibold text-slate-700">Paper size</label>
                <select id="paper-size" value={paperSize} className={fieldClass} onChange={(e) => setPaperSize(e.target.value)}>
                  <option value="A3">A3</option>
                  <option value="A4">A4</option>
                </select>
              </div>
              <div>
                <label htmlFor="print-side" className="block text-sm font-semibold text-slate-700">Sides</label>
                <select id="print-side" value={printSide} className={fieldClass} onChange={(e) => setPrintSide(e.target.value)}>
                  <option value="Single Side Print">Single sided</option>
                  <option value="Double Side Print">Double sided</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <aside className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl shadow-slate-300/50 sm:p-7 lg:sticky lg:top-24">
          <p className="text-sm font-semibold text-indigo-200">ORDER SUMMARY</p>
          <h2 className="mt-2 text-2xl font-bold">Almost there</h2>
          <div className="mt-7 space-y-4 border-b border-white/10 pb-5 text-sm">
            <div className="flex justify-between gap-4 text-slate-300">
              <span>Pages</span><span className="font-medium text-white">{pdfPages || "—"}</span>
            </div>
            <div className="flex justify-between gap-4 text-slate-300">
              <span>Copies</span><span className="font-medium text-white">{copiesCount}</span>
            </div>
            <div className="flex justify-between gap-4 text-slate-300">
              <span>Print type</span><span className="text-right font-medium text-white">{paperColor}</span>
            </div>
            <div className="flex justify-between gap-4 text-slate-300">
              <span>Price per page</span>
              <span className="font-medium text-white">
                {pricing
                  ? `₹${paperColor === "Black and White" ? pricing.blackAndWhite : pricing.color}`
                  : "Loading..."}
              </span>
            </div>
            <div className="flex justify-between gap-4 text-slate-300">
              <span>Wallet balance</span><span className="font-medium text-white">₹{walletAmount || "0"}</span>
            </div>
          </div>
          {pricingError && (
            <p className="mb-3 text-sm text-rose-300" role="alert">{pricingError}</p>
          )}
          {contactError ? (
            <p className="mb-3 text-sm text-rose-300" role="alert">{contactError}</p>
          ) : !contactLoaded || !hasLinkedContactDetails ? (
            <div className="mb-4 rounded-xl border border-amber-200/20 bg-amber-300/10 p-4 text-sm text-amber-100">
              <p>
                Add a valid email address and phone number before creating a print request.
              </p>
              <Link to="/account" className="mt-2 inline-block font-semibold underline underline-offset-2">
                Update contact details
              </Link>
            </div>
          ) : null}
          <div className="flex items-end justify-between py-5">
            <span className="text-sm text-slate-300">Estimated total</span>
            <span className="text-3xl font-bold tracking-tight">₹{amount || "0"}</span>
          </div>
          <button
            type="button"
            className="w-full rounded-xl bg-white px-4 py-3.5 font-semibold text-slate-950 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={payThroughWallet}
            disabled={!selectedFile || !pdfPages || amount === "" || !pricing || Boolean(pricingError) || !contactLoaded || !hasLinkedContactDetails || Boolean(contactError)}
          >
            Pay with wallet
          </button>
          <button
            type="button"
            className="mt-3 w-full rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!contactLoaded || !hasLinkedContactDetails || Boolean(contactError)}
          >
            Pay through UPI
          </button>
          <p className="mt-4 text-center text-xs leading-5 text-slate-400">Your document is only used to fulfill this print order.</p>
        </aside>
      </div>
    </main>
  );
}
