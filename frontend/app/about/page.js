import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[70vh] max-w-4xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">About us</p>
        <h1 className="mt-3 text-4xl font-bold">Built for neighbourhood shops</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          SmartShop 360 is a unified retail platform designed to help independent shops manage inventory, understand demand and prevent avoidable stock loss.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Inventory", "Track products and stock levels"],
            ["Insights", "Understand sales and demand"],
            ["Control", "Prevent waste and stockouts"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
