import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-50 px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Retail made simple
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Manage your store smarter with SmartShop 360
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Manage inventory, understand customer demand and reduce unnecessary stock losses with clear, practical insights.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-bold text-white shadow-sm hover:bg-blue-700"
        >
          Explore Dashboard
        </Link>
      </div>
    </section>
  );
}
