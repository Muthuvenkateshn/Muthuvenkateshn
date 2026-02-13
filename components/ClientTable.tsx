'use client';

import { useMemo, useState } from 'react';

type ClientDoc = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  createdBy: string;
  createdAt: string;
};

const emptyForm = { name: '', email: '', phone: '', company: '', address: '' };

export default function ClientTable({ initialClients, canManageAll }: { initialClients: ClientDoc[]; canManageAll: boolean }) {
  const [clients, setClients] = useState(initialClients);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(
    () => clients.filter((c) => [c.name, c.email, c.company || '', c.createdBy].join(' ').toLowerCase().includes(query.toLowerCase())),
    [clients, query]
  );

  async function submitClient(e: React.FormEvent) {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/api/clients/${editingId}` : '/api/clients';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if (!res.ok) return alert('Failed to save client');
    const payload = await res.json();
    if (editingId) setClients((prev) => prev.map((c) => (c._id === editingId ? payload : c)));
    else setClients((prev) => [payload, ...prev]);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function removeClient(id: string) {
    if (!confirm('Delete this client?')) return;
    const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' });
    if (!res.ok) return alert('Unable to delete');
    setClients((prev) => prev.filter((c) => c._id !== id));
  }

  function editClient(c: ClientDoc) {
    setEditingId(c._id);
    setForm({ name: c.name, email: c.email, phone: c.phone, company: c.company || '', address: c.address || '' });
  }

  function exportFile(type: 'csv' | 'excel') {
    const rows = filtered.map((c) => [c._id, c.name, c.email, c.phone, c.company || '', c.address || '', c.createdBy]);
    const sep = type === 'csv' ? ',' : '\t';
    const header = ['_id', 'Name', 'Email', 'Phone', 'Company', 'Address', 'Created By'];
    const content = [header, ...rows].map((r) => r.join(sep)).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `clients.${type === 'csv' ? 'csv' : 'xls'}`;
    link.click();
  }

  return (
    <section className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
      <div className="mb-4 flex flex-wrap justify-between gap-2">
        <input className="rounded-lg border border-white/30 bg-white/20 px-3 py-2" placeholder="Search clients..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex gap-2 text-sm">
          <button className="rounded-lg bg-emerald-500 px-3 py-2" onClick={() => exportFile('csv')}>Export CSV</button>
          <button className="rounded-lg bg-cyan-500 px-3 py-2" onClick={() => exportFile('excel')}>Export Excel</button>
        </div>
      </div>

      <form className="mb-4 grid gap-2 md:grid-cols-2" onSubmit={submitClient}>
        {Object.entries(form).map(([key, value]) => (
          <input
            key={key}
            required={['name', 'email', 'phone'].includes(key)}
            className="rounded-lg border border-white/30 bg-white/20 px-3 py-2"
            placeholder={key[0].toUpperCase() + key.slice(1)}
            value={value}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
          />
        ))}
        <button className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 md:col-span-2">{editingId ? 'Update Client' : 'Create Client'}</button>
      </form>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-white/20">
            <tr>
              <th className="p-2 text-left">Name</th><th className="p-2 text-left">Email</th><th className="p-2 text-left">Phone</th><th className="p-2 text-left">Company</th><th className="p-2 text-left">Created By</th><th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c._id} className="odd:bg-white/10">
                <td className="p-2">{c.name}</td><td className="p-2">{c.email}</td><td className="p-2">{c.phone}</td><td className="p-2">{c.company}</td><td className="p-2">{c.createdBy}</td>
                <td className="p-2 text-right">
                  <button className="mr-2 rounded bg-amber-500 px-2 py-1" onClick={() => editClient(c)}>Edit</button>
                  {(canManageAll || true) && <button className="rounded bg-rose-500 px-2 py-1" onClick={() => removeClient(c._id)}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
