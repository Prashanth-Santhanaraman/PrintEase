import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "./Loading";

export default function Myorders() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserDocuments", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setDocuments(res.data.documents);
        setIsLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (isLoading) return <Loading />;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">ORDER ACTIVITY</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">My orders</h1>
          <p className="mt-3 text-slate-500">Follow the progress of your print jobs and revisit your documents.</p>
        </div>
        <Link
          to="/print"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          <span className="text-lg leading-none">+</span> New print order
        </Link>
      </div>

      {documents.length > 0 ? (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <article key={document._id || document.orderId} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  document.isDelivered
                    ? "bg-emerald-50 text-emerald-700"
                    : document.isPrintCompleted
                      ? "bg-indigo-50 text-indigo-700"
                      : "bg-amber-50 text-amber-700"
                }`}>
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" />
                  {document.isDelivered
                    ? "Delivered"
                    : document.isPrintCompleted
                      ? "Printed"
                      : "In progress"}
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Order {document.orderId}</p>
              <h2 className="mt-1 truncate text-lg font-bold text-slate-950">{document.title || "Untitled document"}</h2>
              {document.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{document.description}</p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Copies</p>
                  <p className="mt-1 font-semibold text-slate-700">{document.copies}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Print sides</p>
                  <p className="mt-1 font-semibold text-slate-700">{document.printSides}</p>
                </div>
              </div>

              {document.documentGdriveId && (
                <a
                  href={`https://drive.google.com/file/d/${document.documentGdriveId}/view?usp=drivesdk`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  View document
                </a>
              )}
            </article>
          ))}
        </section>
      ) : (
        <section className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
              <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M14 3.75v4h4M8.5 13h7M8.5 16.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h2 className="mt-5 text-lg font-bold text-slate-950">No print orders yet</h2>
          <p className="mt-2 text-sm text-slate-500">Your orders will show up here once you send a document to print.</p>
          <Link to="/print" className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Create your first order
          </Link>
        </section>
      )}
    </main>
  );
}
