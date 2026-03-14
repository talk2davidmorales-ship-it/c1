import { NextRequest, NextResponse } from "next/server";
import { getCustomer, updateCustomer, archiveCustomer } from "@/lib/customers";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params;
  const id = parseInt(rawId);
  const customer = getCustomer(id);
  if (!customer) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(customer);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params;
  const id = parseInt(rawId);
  const body = await req.json();

  if (body.first_name !== undefined && !body.first_name.trim()) {
    return NextResponse.json({ error: "First name cannot be empty." }, { status: 400 });
  }
  if (body.last_name !== undefined && !body.last_name.trim()) {
    return NextResponse.json({ error: "Last name cannot be empty." }, { status: 400 });
  }

  const updated = updateCustomer(id, {
    first_name: body.first_name?.trim(),
    last_name: body.last_name?.trim(),
    email: body.email?.trim(),
    phone: body.phone?.trim(),
    company: body.company?.trim(),
    address: body.address?.trim(),
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : undefined,
    notes: body.notes,
  });

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params;
  const id = parseInt(rawId);
  archiveCustomer(id);
  return NextResponse.json({ ok: true });
}
