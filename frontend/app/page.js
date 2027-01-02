import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">One simple platform</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">Everything your store needs</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Inventory Management"
            description="Track products, monitor available stock and manage inventory efficiently."
            action="View Dashboard"
            href="/dashboard"
          />
          <Card
            title="AI-Powered Insights"
            description="Understand product demand and receive intelligent stock recommendations."
            action="Explore AI Insights"
            href="/ai-insights"
          />
          <Card
            title="Business Analytics"
            description="Understand sales performance and identify opportunities for growth."
            action="Learn More"
            href="/about"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
