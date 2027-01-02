import Link from "next/link";

export default function Card({ title, description, action, href }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
      {action && href && (
        <Link href={href} className="mt-5 inline-block font-bold text-blue-700 hover:text-blue-900">
          {action} →
        </Link>
      )}
    </article>
  );
}
