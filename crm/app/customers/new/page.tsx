import CustomerForm from "@/components/CustomerForm";
import Link from "next/link";

export default function NewCustomerPage() {
  return (
    <div>
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-900">Customers</Link>
        <span>/</span>
        <span className="text-gray-900">New Customer</span>
      </nav>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Add Customer</h1>
      <CustomerForm mode="create" />
    </div>
  );
}
