import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Loading from "./Loading";

export default function Home() {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setUsername(res.data.userInfo.name);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (isLoading) return <Loading />;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white shadow-2xl shadow-slate-300/50 sm:px-10 sm:py-14 lg:px-14">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute -bottom-48 right-1/4 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            YOUR PRINTING, MADE SIMPLE
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Hello, {username} <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Send your documents to print in just a few clicks. Choose your
            settings, review the price, and we’ll take it from there.
          </p>
          <Link
            to="/print"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            Start a print order
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
        <div className="relative mt-10 grid grid-cols-2 gap-3 sm:absolute sm:bottom-10 sm:right-10 sm:mt-0 sm:w-64 sm:grid-cols-1">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
            <p className="text-sm text-slate-300">Simple setup</p>
            <p className="mt-1 font-semibold">Upload, customize, print</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
            <p className="text-sm text-slate-300">Stay in control</p>
            <p className="mt-1 font-semibold">Track every order</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          to="/print"
          className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v6H7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M17 11h.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <h2 className="mt-5 font-bold text-slate-950">Print a document</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Upload a PDF and choose the options that work for you.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">Create an order →</span>
        </Link>
        <Link
          to="/orders"
          className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path d="M7 4h10a2 2 0 0 1 2 2v15l-7-4-7 4V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M9 9h6M9 12h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <h2 className="mt-5 font-bold text-slate-950">Your orders</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Check the latest status of your documents and print jobs.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">View orders →</span>
        </Link>
        <Link
          to="/wallet"
          className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H20v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M4 8h13a2 2 0 0 1 2 2v3h-5a2 2 0 0 1 0-4h5M15 11h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h2 className="mt-5 font-bold text-slate-950">Wallet</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">See your available balance before placing your next order.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">Check balance →</span>
        </Link>
      </section>
    </main>
  );
}
