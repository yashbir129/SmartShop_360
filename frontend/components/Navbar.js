"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Dashboard", "/dashboard"],
  ["About", "/about"],
  ["AI Insights", "/ai-insights"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
        <Link href="/" className="text-xl font-bold text-blue-700" onClick={() => setOpen(false)}>
          SmartShop <span className="text-slate-900">360</span>
        </Link>
        <button
          type="button"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold sm:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <div className="hidden items-center gap-7 sm:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-blue-700">
              {label}
            </Link>
          ))}
          <Link href="/login" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-100 px-5 py-3 sm:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="py-1 text-sm font-semibold text-slate-700" onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link href="/login" className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white" onClick={() => setOpen(false)}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
