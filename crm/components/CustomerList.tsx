"use client";

import Link from "next/link";
import { Customer } from "@/lib/customers";

function initials(c: Customer) {
  return `${c.first_name[0] ?? ""}${c.last_name[0] ?? ""}`.toUpperCase();
}

function avatarColor(id: number) {
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-purple-100 text-purple-700",
    "bg-green-100 text-green-700",
    "bg-orange-100 text-orange-700",
    "bg-pink-100 text-pink-700",
    "bg-teal-100 text-teal-700",
  ];
  return colors[id % colors.length];
}

export default function CustomerList({
  customers,
  query,
}: {
  customers: Customer[];
  query: string;
}) {
  if (customers.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        {query ? (
          <>
            <p className="text-lg font-medium text-gray-500">No results for "{query}"</p>
            <p className="text-sm mt-1">Try a different name, email, or tag.</p>
          </>
        ) : (
          <>
            <p className="text-lg font-medium text-gray-500">No customers yet</p>
            <p className="text-sm mt-1">
              <Link href="/customers/new" className="text-blue-600 hover:underline">
                Add your first customer
              </Link>{" "}
              to get started.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {customers.map((c) => (
        <Link
          key={c.id}
          href={`/customers/${c.id}`}
          className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex items-center gap-4 hover:border-blue-300 hover:shadow-sm transition-all group"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shrink-0 ${avatarColor(c.id)}`}
          >
            {initials(c)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                {c.first_name} {c.last_name}
              </span>
              {c.company && (
                <span className="text-sm text-gray-500 truncate">{c.company}</span>
              )}
            </div>
            <div className="flex gap-4 mt-0.5 text-sm text-gray-500">
              {c.email && <span className="truncate">{c.email}</span>}
              {c.phone && <span className="shrink-0">{c.phone}</span>}
            </div>
          </div>

          {c.tags.length > 0 && (
            <div className="flex gap-1.5 shrink-0">
              {c.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {c.tags.length > 3 && (
                <span className="text-xs text-gray-400">+{c.tags.length - 3}</span>
              )}
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
