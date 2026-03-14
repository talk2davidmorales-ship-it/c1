'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Customer } from '@/lib/customers';

interface Props {
  customer?: Customer;
}

export default function CustomerForm({ customer }: Props) {
  const router = useRouter();
  const isEdit = !!customer;

  const [form, setForm] = useState({
    first_name: customer?.first_name ?? '',
    last_name: customer?.last_name ?? '',
    email: customer?.email ?? '',
    phone: customer?.phone ?? '',
    company: customer?.company ?? '',
    address: customer?.address ?? '',
    notes: customer?.notes ?? '',
  });

  const [tags, setTags] = useState<string[]>(customer?.tags ?? []);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const tagInputRef = useRef<HTMLInputElement>(null);

  function set(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function addTag() {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) {
      setTags(prev => [...prev, t]);
    }
    setTagInput('');
  }

  function onTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags(prev => prev.slice(0, -1));
    }
  }

  function removeTag(tag: string) {
    setTags(prev => prev.filter(t => t !== tag));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim()) {
      setError('First name and last name are required.');
      return;
    }
    setSaving(true);
    setError('');

    const payload = { ...form, tags };

    const res = isEdit
      ? await fetch(`/api/customers/${customer!.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      : await fetch('/api/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Something went wrong.');
      setSaving(false);
      return;
    }

    const saved = await res.json();
    router.push(`/customers/${saved.id}`);
    router.refresh();
  }

  async function handleArchive() {
    if (!customer) return;
    const action = customer.archived ? 'unarchive' : 'archive';
    if (!confirm(`Are you sure you want to ${action} this customer?`)) return;
    await fetch(`/api/customers/${customer.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ archived: !customer.archived }),
    });
    router.push('/');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="First Name" required>
          <input
            type="text"
            value={form.first_name}
            onChange={e => set('first_name', e.target.value)}
            placeholder="Jane"
            className={input}
            required
          />
        </Field>
        <Field label="Last Name" required>
          <input
            type="text"
            value={form.last_name}
            onChange={e => set('last_name', e.target.value)}
            placeholder="Smith"
            className={input}
            required
          />
        </Field>
      </div>

      {/* Contact info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email">
          <input
            type="email"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            placeholder="jane@example.com"
            className={input}
          />
        </Field>
        <Field label="Phone">
          <input
            type="tel"
            value={form.phone}
            onChange={e => set('phone', e.target.value)}
            placeholder="(310) 555-1234"
            className={input}
          />
        </Field>
      </div>

      <Field label="Company">
        <input
          type="text"
          value={form.company}
          onChange={e => set('company', e.target.value)}
          placeholder="Acme Co."
          className={input}
        />
      </Field>

      <Field label="Address">
        <input
          type="text"
          value={form.address}
          onChange={e => set('address', e.target.value)}
          placeholder="123 Main St, Los Angeles, CA 90001"
          className={input}
        />
      </Field>

      {/* Tags */}
      <Field label="Tags" hint="Press Enter or comma to add">
        <div
          className="flex flex-wrap gap-1.5 w-full px-3 py-2 rounded-lg border border-gray-200 bg-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent cursor-text min-h-[42px]"
          onClick={() => tagInputRef.current?.focus()}
        >
          {tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="hover:text-blue-900 leading-none">×</button>
            </span>
          ))}
          <input
            ref={tagInputRef}
            type="text"
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            onKeyDown={onTagKeyDown}
            onBlur={addTag}
            placeholder={tags.length === 0 ? 'VIP, lead, contractor...' : ''}
            className="flex-1 min-w-[120px] outline-none text-sm bg-transparent placeholder-gray-300"
          />
        </div>
      </Field>

      {/* Notes */}
      <Field label="Notes">
        <textarea
          value={form.notes}
          onChange={e => set('notes', e.target.value)}
          placeholder="Any free-form context about this customer..."
          rows={4}
          className={`${input} resize-none`}
        />
      </Field>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Customer'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
        {isEdit && (
          <button
            type="button"
            onClick={handleArchive}
            className="text-sm text-gray-400 hover:text-red-600 transition-colors"
          >
            {customer?.archived ? 'Unarchive' : 'Archive customer'}
          </button>
        )}
      </div>
    </form>
  );
}

const input = 'w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-300';

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
        {hint && <span className="font-normal text-gray-400 ml-1">— {hint}</span>}
      </label>
      {children}
    </div>
  );
}
