import { useEffect, useState } from "react";
import axios from "axios";

export default function Account() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setEmail(res.data.userInfo.email || "");
        setPhone(res.data.userInfo.phone || "");
      })
      .catch((error) => {
        console.error(error);
        setErrorMessage(
          error.response?.data?.message || "Could not load your account details."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.put(
        "http://localhost:4000/api/xerox/contactDetails",
        { email, phone },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      setEmail(response.data.userInfo.email);
      setPhone(response.data.userInfo.phone);
      setSuccessMessage(response.data.message);
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error.response?.data?.message || "Could not update your account details."
      );
    } finally {
      setSaving(false);
    }
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm font-semibold text-slate-700 shadow-xl shadow-slate-200/50">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-600" />
          Loading your account...
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
          ACCOUNT SETTINGS
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Contact details
        </h1>
        <p className="mt-3 text-slate-500">
          Keep your email address and phone number up to date for print requests.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Your email address is also used to sign in.
        </p>
      </div>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="account-email" className="block text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              id="account-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="account-phone" className="block text-sm font-semibold text-slate-700">
              Phone number
            </label>
            <input
              id="account-phone"
              type="tel"
              autoComplete="tel"
              minLength={7}
              maxLength={20}
              pattern="\+?[0-9\s()-]{7,20}"
              title="Enter a valid phone number."
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={fieldClass}
            />
          </div>

          {errorMessage && (
            <p className="text-sm font-medium text-rose-600" role="alert">
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p className="text-sm font-medium text-emerald-700" role="status">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
          >
            {saving ? "Saving..." : "Save contact details"}
          </button>
        </form>
      </section>
    </main>
  );
}
