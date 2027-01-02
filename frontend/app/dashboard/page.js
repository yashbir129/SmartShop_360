import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  const products = [
    ["Rice 5 kg", "120 units", "Healthy"],
    ["Milk 1 litre", "12 units", "Low stock"],
    ["Cooking Oil", "8 units", "Low stock"],
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-bold sm:text-4xl">Store Dashboard</h1>
        <p className="mt-3 text-slate-600">Monitor inventory, product availability and store performance.</p>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-6">
            <p className="font-semibold text-slate-700">Total Products</p>
            <p className="mt-3 text-4xl font-bold text-blue-700">250</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-6">
            <p className="font-semibold text-slate-700">Low-stock Items</p>
            <p className="mt-3 text-4xl font-bold text-amber-700">18</p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-6 sm:col-span-2 lg:col-span-1">
            <p className="font-semibold text-slate-700">Inventory Status</p>
            <p className="mt-3 text-3xl font-bold text-emerald-700">Healthy</p>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-bold">Recent inventory</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Quantity</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map(([name, quantity, status]) => (
                  <tr key={name} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-semibold">{name}</td>
                    <td className="px-5 py-4 text-slate-600">{quantity}</td>
                    <td className="px-5 py-4 text-slate-600">{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
