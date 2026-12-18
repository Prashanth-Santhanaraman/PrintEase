import { useEffect, useState } from "react";

function Loading() {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-[calc(100vh-65px)] flex-col items-center justify-center px-4 text-center">
      <span className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" role="status" aria-label="Loading" />
      <p className="mt-5 text-sm font-semibold text-slate-700">Getting everything ready...</p>
      {showMessage && (
        <p className="mt-2 text-sm text-slate-500">This is taking longer than expected. Try refreshing the page.</p>
      )}
    </main>
  );
}

export default Loading;
