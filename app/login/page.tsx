'use client';

import { FormEvent, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn('credentials', { username, password, redirect: false });
    setLoading(false);
    if (result?.error) return setError('Invalid username or password');
    router.push('/dashboard');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center p-4">
      <form onSubmit={onSubmit} className="w-full rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
        <h1 className="mb-6 text-2xl font-bold">NextAuth Login</h1>
        <div className="space-y-3">
          <input className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2" required placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input className="w-full rounded-lg border border-white/30 bg-white/20 px-3 py-2" required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="mt-3 text-sm text-rose-200">{error}</p>}
        <button disabled={loading} className="mt-4 w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-700 px-4 py-2 disabled:opacity-70">{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
    </main>
  );
}
