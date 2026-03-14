'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Customer } from '@/lib/customers';
import CustomerForm from '@/components/CustomerForm';

function avatarColor(id: number) {
  const colors = [
    'bg-blue-100 text-blue-700',
    'bg-purple-100 text-purple-700',
    'bg-green-100 text-green-700',
    'bg-orange-100 text-orange-700',
    'bg-pink-100 text-pink-700',
    'bg-teal-100 text-teal-700',
  ];
  return colors[id % colors.length];
}

function initials(c: Customer) {
  return `${c.first_name[0] ?? ''}${c.last_name[0] ?? ''}`.toUpperCase();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function CustomerDetail({ customer }: { customer: Customer }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-gray-900">Customers</Link>
          <span>/</span>
          <button onClick={() => setEditing(false)} className="hover:text-gray-900">
            {customer.first_name} {customer.last_name}
          </button>
          <span>/</span>
          <span className="text-gray-900">Edit</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Edit Customer</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <CustomerForm customer={customer} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-900">Customers</Link>
        <span>/</span>
        <span className="text-gray-900">{customer.first_name} {customer.last_name}</span>
      </div>

      {/* Header card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
        <div className="flex items-start gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl shrink-0 ${avatarColor(customer.id)}`}>
            {initials(customer)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {customer.first_name} {customer.last_name}
                </h1>
                {customer.company && (
                  <p className="text-gray-500 text-sm mt-0.5">{customer.company}</p>
                )}
              </div>
              <button
                onClick={() => setEditing(true)}
                className="shrink-0 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Edit
              </button>
            </div>

            {customer.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {customer.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact details */}
      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 mb-4">
        {customer.email && (
          <DetailRow icon="email" label="Email">
            <a href={`mailto:${customer.email}`} className="text-blue-600 hover:underline text-sm">
              {customer.email}
            </a>
          </DetailRow>
        )}
        {customer.phone && (
          <DetailRow icon="phone" label="Phone">
            <a href={`tel:${customer.phone}`} className="text-blue-600 hover:underline text-sm">
              {customer.phone}
            </a>
          </DetailRow>
        )}
        {customer.address && (
          <DetailRow icon="address" label="Address">
            <span className="text-sm text-gray-700">{customer.address}</span>
          </DetailRow>
        )}
        <DetailRow icon="date" label="Added">
          <span className="text-sm text-gray-500">{formatDate(customer.created_at)}</span>
        </DetailRow>
      </div>

      {/* Notes */}
      {customer.notes && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Notes</h2>
          <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{customer.notes}</p>
        </div>
      )}

      {/* Archived notice */}
      {!!customer.archived && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-5 py-4 text-sm text-yellow-800">
          This customer is archived.
        </div>
      )}
    </div>
  );
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  const icons: Record<string, React.ReactNode> = {
    email: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    phone: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    address: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    date: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  };

  return (
    <div className="flex items-center gap-3 px-5 py-3.5">
      <span className="text-gray-400 shrink-0">{icons[icon]}</span>
      <span className="text-xs font-medium text-gray-400 w-14 shrink-0">{label}</span>
      <div className="flex-1">{children}</div>
    </div>
  );
}
