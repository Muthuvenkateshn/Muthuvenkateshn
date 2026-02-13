'use client';

import { useState } from 'react';

type UserDoc = { _id: string; username: string; fullName: string; role: 'admin' | 'user' };

export default function UserTable({ initialUsers }: { initialUsers: UserDoc[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [form, setForm] = useState({ username: '', fullName: '', role: 'user', password: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  async function submitUser(e: React.FormEvent) {
    e.preventDefault();
    const url = editingId ? `/api/users/${editingId}` : '/api/users';
    const method = editingId ? 'PUT' : 'POST';
    const payload = editingId && !form.password ? { username: form.username, fullName: form.fullName, role: form.role } : form;
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) return alert('Failed to save user');
    const user = await res.json();
    if (editingId) setUsers((prev) => prev.map((u) => (u._id === editingId ? user : u)));
    else setUsers((prev) => [user, ...prev]);
    setEditingId(null);
    setForm({ username: '', fullName: '', role: 'user', password: '' });
  }

  async function deleteUser(id: string, username: string) {
    if (username === 'admin') return alert('Default admin cannot be deleted');
    if (!confirm('Delete this user?')) return;
    const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
    if (!res.ok) return alert('Unable to delete user');
    setUsers((prev) => prev.filter((u) => u._id !== id));
  }

  return (
    <section className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
      <form className="mb-4 grid gap-2 md:grid-cols-2" onSubmit={submitUser}>
        <input className="rounded-lg border border-white/30 bg-white/20 px-3 py-2" required placeholder="Username" value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} />
        <input className="rounded-lg border border-white/30 bg-white/20 px-3 py-2" required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
        <select className="rounded-lg border border-white/30 bg-white/20 px-3 py-2" value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value as 'admin' | 'user' }))}>
          <option value="admin">admin</option>
          <option value="user">user</option>
        </select>
        <input className="rounded-lg border border-white/30 bg-white/20 px-3 py-2" placeholder={editingId ? 'New Password (optional)' : 'Password'} required={!editingId} value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
        <button className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 md:col-span-2">{editingId ? 'Update User' : 'Create User'}</button>
      </form>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-white/20"><tr><th className="p-2 text-left">Username</th><th className="p-2 text-left">Full Name</th><th className="p-2 text-left">Role</th><th className="p-2">Actions</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="odd:bg-white/10">
                <td className="p-2">{u.username}</td>
                <td className="p-2">{u.fullName}</td>
                <td className="p-2"><span className={`rounded px-2 py-1 text-xs ${u.role === 'admin' ? 'bg-purple-600' : 'bg-blue-600'}`}>{u.role}</span></td>
                <td className="p-2 text-right">
                  <button className="mr-2 rounded bg-amber-500 px-2 py-1" onClick={() => { setEditingId(u._id); setForm({ username: u.username, fullName: u.fullName, role: u.role, password: '' }); }}>Edit</button>
                  <button className="rounded bg-rose-500 px-2 py-1" onClick={() => deleteUser(u._id, u.username)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
