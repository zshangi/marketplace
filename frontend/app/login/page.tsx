'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [email, setEmail] = useState('supplier@test.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');

    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      setError('Invalid email or password');
      return;
    }

    const user = await res.json();

    localStorage.setItem('user', JSON.stringify(user));
    router.push('/dashboard/products');
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-950">Marketplace</h1>
        <p className="mt-1 text-sm text-slate-500">Login to dashboard</p>

        <div className="mt-6 space-y-3">
          <input
            className="w-full rounded-md border px-3 py-2 text-sm text-slate-900 outline-blue-600"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-md border px-3 py-2 text-sm text-slate-900 outline-blue-600"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full rounded-md bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>
        </div>
      </div>
    </main>
  );
}