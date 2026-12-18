import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "./Loading";

export default function Wallet() {
  const [walletAmount, setWalletAmount] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setWalletAmount(res.data.userInfo.wallet);
        setIsLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (isLoading) return <Loading />;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">YOUR ACCOUNT</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Wallet</h1>
        <p className="mt-3 text-slate-500">A quick look at the balance available for your print orders.</p>
      </div>

      <section className="relative max-w-2xl overflow-hidden rounded-[2rem] bg-indigo-600 p-7 text-white shadow-2xl shadow-indigo-200/70 sm:p-10">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-indigo-100">Available balance</p>
            <p className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">₹{walletAmount}</p>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H20v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M4 8h13a2 2 0 0 1 2 2v3h-5a2 2 0 0 1 0-4h5M15 11h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="relative mt-8 border-t border-white/20 pt-5">
          <p className="text-sm leading-6 text-indigo-100">Your balance is ready to use when you place a print order.</p>
        </div>
      </section>

      <section className="mt-6 max-w-2xl rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <h2 className="font-bold text-slate-950">Ready for your next print?</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">Your wallet balance will be shown again before checkout.</p>
          </div>
        </div>
        <button className="mt-5 w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:mt-0 sm:w-auto">
          Recharge the wallet
        </button>
      </section>
    </main>
  );
}
