import { NextRequest, NextResponse } from 'next/server';
import { getCustomer, updateCustomer, archiveCustomer, unarchiveCustomer } from '@/lib/customers';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = getCustomer(Number(id));
  if (!customer) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(customer);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  if (body.archived === true) {
    archiveCustomer(Number(id));
    return NextResponse.json({ ok: true });
  }
  if (body.archived === false) {
    unarchiveCustomer(Number(id));
    return NextResponse.json({ ok: true });
  }

  const updated = updateCustomer(Number(id), {
    first_name: body.first_name?.trim(),
    last_name: body.last_name?.trim(),
    email: body.email?.trim() || undefined,
    phone: body.phone?.trim() || undefined,
    company: body.company?.trim() || undefined,
    address: body.address?.trim() || undefined,
    tags: Array.isArray(body.tags) ? body.tags : undefined,
    notes: body.notes?.trim() || undefined,
  });

  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(updated);
}
