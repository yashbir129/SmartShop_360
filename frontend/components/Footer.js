import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-5 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-lg font-bold">SmartShop 360</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-5 text-sm text-slate-300">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Login</Link>
        </div>
        <p className="mt-6 text-sm text-slate-400">© 2026 SmartShop 360. All rights reserved.</p>
      </div>
    </footer>
  );
}
