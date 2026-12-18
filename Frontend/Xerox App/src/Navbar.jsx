import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [localLoggedIn, setLocalLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [role, setRole] = useState(localStorage.getItem("role") || "User");

  useEffect(() => {
    const syncAuth = () => {
      setLocalLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      setRole(localStorage.getItem("role") || "User");
    };
    window.addEventListener("storage", syncAuth);

    const interval = setInterval(syncAuth, 500);

    return () => {
      window.removeEventListener("storage", syncAuth);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    setLocalLoggedIn(false);
    setRole("User");
    navigate("/");
  };

  const isAdmin = role === "Admin";
  const homePath = isAdmin ? "/admin" : "/home";

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to={localLoggedIn ? homePath : "/"}
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-950">
            Print<span className="text-indigo-600">Ease</span>
          </span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {localLoggedIn ? (
            <>
              {isAdmin ? (
                <>
                  <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
                  <NavLink to="/admin/payments" className={linkClass}>All payments</NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/home" className={linkClass}>Home</NavLink>
                  <NavLink to="/print" className={linkClass}>New print</NavLink>
                  <NavLink to="/orders" className={linkClass}>My orders</NavLink>
                  <NavLink to="/wallet" className={linkClass}>Wallet</NavLink>
                  <NavLink to="/account" className={linkClass}>Account</NavLink>
                </>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="ml-3 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/"
              className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {localLoggedIn ? (
              <>
                {isAdmin ? (
                  <>
                    <NavLink to="/admin" end className={linkClass} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
                    <NavLink to="/admin/payments" className={linkClass} onClick={() => setMenuOpen(false)}>All payments</NavLink>
                  </>
                ) : (
                  <>
                    <NavLink to="/home" className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/print" className={linkClass} onClick={() => setMenuOpen(false)}>New print</NavLink>
                    <NavLink to="/orders" className={linkClass} onClick={() => setMenuOpen(false)}>My orders</NavLink>
                    <NavLink to="/wallet" className={linkClass} onClick={() => setMenuOpen(false)}>Wallet</NavLink>
                    <NavLink to="/account" className={linkClass} onClick={() => setMenuOpen(false)}>Account</NavLink>
                  </>
                )}
                <button
                  type="button"
                  onClick={(event) => {
                    handleLogout(event);
                    setMenuOpen(false);
                  }}
                  className="mt-1 rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-rose-700 hover:bg-rose-50"
                >
                  Log out
                </button>
              </>
            ) : (
              <Link to="/" className={linkClass} onClick={() => setMenuOpen(false)}>Sign in</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
