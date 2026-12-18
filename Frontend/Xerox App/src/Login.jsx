import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4000/api/auth/signIn", { email, password })
      .then((res) => {
        const role = res.data.role || "User";
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("role", role);
        navigate(role === "Admin" ? "/admin" : "/home");
      })
      .catch((err) => console.error(err));
  };

  return (
    <main className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section className="hidden rounded-[2rem] bg-indigo-600 p-10 text-white shadow-2xl shadow-indigo-200 lg:block">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">Print without the hassle</p>
        <h1 className="mt-4 max-w-lg text-5xl font-semibold leading-tight tracking-tight">Your documents, ready when you are.</h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-indigo-100">
          Manage print jobs, follow order updates, and keep everything you need in one place.
        </p>
        <div className="mt-12 flex items-center gap-3">
          <span className="flex -space-x-2">
            <span className="h-9 w-9 rounded-full border-2 border-indigo-600 bg-amber-300" />
            <span className="h-9 w-9 rounded-full border-2 border-indigo-600 bg-emerald-300" />
            <span className="h-9 w-9 rounded-full border-2 border-indigo-600 bg-sky-300" />
          </span>
          <p className="text-sm text-indigo-100">A simpler way to get things printed</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-md">
        <div className="mb-8 lg:hidden">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Welcome to PrintEase</p>
        </div>
        <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
          <p className="text-sm font-semibold text-indigo-600">WELCOME BACK</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Sign in to your account</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Pick up where you left off and manage your print orders.</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">Password</label>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  minLength={8}
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Use at least 8 characters, including a number, a lowercase letter, and an uppercase letter."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-20 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 my-auto h-fit text-xs font-semibold text-slate-500 hover:text-indigo-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Sign in
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            New to PrintEase?{" "}
            <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">Create an account</Link>
          </p>
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">A quick, convenient way to print what matters.</p>
      </section>
    </main>
  );
}
