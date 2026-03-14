import { getCustomer } from '@/lib/customers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CustomerDetail from './CustomerDetail';

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = getCustomer(Number(id));
  if (!customer) notFound();

  return <CustomerDetail customer={customer} />;
}
