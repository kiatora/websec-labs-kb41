import { initDb, pool } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function Home() {
  await initDb();
  const { rows } = await pool.query(
    'SELECT service_name, status, initialized_at FROM app_status ORDER BY id DESC LIMIT 1'
  );
  const info = rows[0];

  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-zinc-950 text-zinc-100">
      <div className="max-w-md w-full rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-4">
        <h1 className="text-2xl font-bold">WebSec Labs</h1>
        <p className="text-sm text-zinc-400">
          Студент: Приходько Борис Валентинович (група КБ-41)
        </p>
        <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-sm space-y-1">
          <p>
            <span className="text-zinc-400">Сервіс:</span>{' '}
            {info?.service_name ?? 'websec-labs'}
          </p>
          <p>
            <span className="text-zinc-400">Статус БД:</span>{' '}
            <span className="text-emerald-400">{info?.status ?? 'connected'}</span>
          </p>
          {info?.initialized_at && (
            <p>
              <span className="text-zinc-400">Ініціалізовано:</span>{' '}
              {new Date(info.initialized_at).toLocaleString('uk-UA')}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}