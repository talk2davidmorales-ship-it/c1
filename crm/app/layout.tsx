import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Simple CRM",
  description: "A no-nonsense CRM for LA small business owners",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 min-h-screen">
        <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-6">
          <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight">
            Simple CRM
          </Link>
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            Customers
          </Link>
          <Link
            href="/customers/new"
            className="ml-auto bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            + Add Customer
          </Link>
        </nav>
        <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
