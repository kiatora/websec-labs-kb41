'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (res.ok && data.token) {
      localStorage.setItem('auth_token', data.token);
      setMessage('Вхід виконано. JWT збережено в localStorage.');
    } else {
      setMessage(data.error ?? 'Помилка входу');
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-zinc-950 text-zinc-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">Вхід — WebSec Labs</h1>
        <input
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Логін"
        />
        <input
          type="password"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 py-2 text-sm font-medium"
        >
          Увійти
        </button>
        {message && <p className="text-sm text-emerald-400">{message}</p>}
      </form>
    </main>
  );
}