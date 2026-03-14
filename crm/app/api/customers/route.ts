import { NextRequest, NextResponse } from 'next/server';
import { listCustomers, createCustomer, getAllTags } from '@/lib/customers';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || undefined;
  const tag = searchParams.get('tag') || undefined;
  const archived = searchParams.get('archived') === 'true';

  if (searchParams.get('tags') === 'all') {
    return NextResponse.json(getAllTags());
  }

  const customers = listCustomers({ search, tag, archived });
  return NextResponse.json(customers);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.first_name?.trim() || !body.last_name?.trim()) {
    return NextResponse.json({ error: 'First name and last name are required' }, { status: 400 });
  }

  const customer = createCustomer({
    first_name: body.first_name.trim(),
    last_name: body.last_name.trim(),
    email: body.email?.trim() || undefined,
    phone: body.phone?.trim() || undefined,
    company: body.company?.trim() || undefined,
    address: body.address?.trim() || undefined,
    tags: Array.isArray(body.tags) ? body.tags : [],
    notes: body.notes?.trim() || undefined,
  });

  return NextResponse.json(customer, { status: 201 });
}
