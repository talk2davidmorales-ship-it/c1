import { notFound } from "next/navigation";
import Link from "next/link";
import { getCustomer } from "@/lib/customers";
import ArchiveButton from "@/components/ArchiveButton";

export const dynamic = "force-dynamic";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function CustomerDetailPage({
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
        <span className="text-gray-900">{customer.first_name} {customer.last_name}</span>
      </nav>

      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
            {customer.first_name[0]}{customer.last_name[0]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {customer.first_name} {customer.last_name}
            </h1>
            {customer.company && (
              <p className="text-gray-500 mt-0.5">{customer.company}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/customers/${customer.id}/edit`}
            className="text-sm font-medium px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 text-gray-700 hover:text-gray-900 transition-colors"
          >
            Edit
          </Link>
          <ArchiveButton customerId={customer.id} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Contact Info
          </h2>
          <dl className="space-y-3">
            {customer.email && (
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Email</dt>
                <dd>
                  <a
                    href={`mailto:${customer.email}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {customer.email}
                  </a>
                </dd>
              </div>
            )}
            {customer.phone && (
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Phone</dt>
                <dd>
                  <a href={`tel:${customer.phone}`} className="text-sm text-gray-900 hover:underline">
                    {customer.phone}
                  </a>
                </dd>
              </div>
            )}
            {customer.address && (
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Address</dt>
                <dd className="text-sm text-gray-900">{customer.address}</dd>
              </div>
            )}
            {!customer.email && !customer.phone && !customer.address && (
              <p className="text-sm text-gray-400 italic">No contact info added</p>
            )}
          </dl>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Details
          </h2>
          <dl className="space-y-3">
            <div>
              <dt className="text-xs text-gray-400 mb-0.5">Added</dt>
              <dd className="text-sm text-gray-900">{formatDate(customer.created_at)}</dd>
            </div>
            {customer.tags.length > 0 && (
              <div>
                <dt className="text-xs text-gray-400 mb-1.5">Tags</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {customer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {customer.notes && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Notes
          </h2>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{customer.notes}</p>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Interaction Log
          </h2>
        </div>
        <p className="text-sm text-gray-400 italic">
          Interaction logging coming soon.
        </p>
      </div>
    </div>
  );
}
