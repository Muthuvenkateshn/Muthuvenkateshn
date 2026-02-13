'use client';

import Link from 'next/link';
import { signOut } from 'next-auth/react';

export default function Navbar({ role, username }: { role: 'admin' | 'user'; username: string }) {
  return (
    <nav className="mb-6 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-indigo-100">Signed in as</p>
          <p className="font-semibold">{username}</p>
        </div>
        <div className="flex gap-2">
          <Link className="rounded-lg bg-white/20 px-3 py-2 text-sm" href="/dashboard">Dashboard</Link>
          {role === 'admin' && <Link className="rounded-lg bg-white/20 px-3 py-2 text-sm" href="/dashboard?tab=users">Users</Link>}
          <button className="rounded-lg bg-rose-500 px-3 py-2 text-sm" onClick={() => signOut({ callbackUrl: '/login' })}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
