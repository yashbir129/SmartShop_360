import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AIInsights() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Smart recommendations</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">AI Business Insights</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Discover demand patterns, forecast inventory requirements and receive clear business recommendations.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-blue-100 bg-blue-50 p-6">
            <h2 className="text-xl font-bold">Demand Forecasting</h2>
            <p className="mt-3 leading-7 text-slate-600">Predict future product demand using historical sales patterns.</p>
            <div className="mt-6 flex h-32 items-end gap-3 rounded-lg bg-white p-4" aria-label="Forecast chart placeholder">
              {[35, 55, 42, 70, 62, 82].map((height, index) => (
                <div key={index} className="flex-1 rounded-t bg-blue-500" style={{ height: `${height}%` }} />
              ))}
            </div>
          </section>
          <section className="rounded-xl border border-emerald-100 bg-emerald-50 p-6">
            <h2 className="text-xl font-bold">Stock Recommendations</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li className="rounded-lg bg-white p-4">Restock milk within 2 days.</li>
              <li className="rounded-lg bg-white p-4">Reduce overstock of cooking oil.</li>
              <li className="rounded-lg bg-white p-4">Review rice demand this weekend.</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
