import CustomerForm from '@/components/CustomerForm';
import Link from 'next/link';

export default function NewCustomerPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-900">Customers</Link>
        <span>/</span>
        <span className="text-gray-900">New Customer</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Add Customer</h1>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <CustomerForm />
      </div>
    </div>
  );
}
