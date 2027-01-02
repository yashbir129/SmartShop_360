import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center px-5 py-12 sm:px-6">
        <form className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-center text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-center text-slate-500">Login to your SmartShop account</p>
          <label className="mt-8 block text-sm font-bold" htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <label className="mt-5 block text-sm font-bold" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <button type="button" className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
            Login
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
}
