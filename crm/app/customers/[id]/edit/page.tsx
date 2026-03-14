import { notFound } from "next/navigation";
import Link from "next/link";
import { getCustomer } from "@/lib/customers";
import CustomerForm from "@/components/CustomerForm";

export const dynamic = "force-dynamic";

export default async function EditCustomerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = parseInt(rawId);
  const customer = getCustomer(id);

  if (!customer || customer.archived) notFound();

  return (
    <div>
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-900">Customers</Link>
        <span>/</span>
        <Link href={`/customers/${customer.id}`} className="hover:text-gray-900">
          {customer.first_name} {customer.last_name}
        </Link>
        <span>/</span>
        <span className="text-gray-900">Edit</span>
      </nav>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Edit Customer</h1>
      <CustomerForm mode="edit" customer={customer} />
    </div>
  );
}
