import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
        MiniShop &middot; Projeto academico &middot; React + TypeScript + Vite
      </footer>
    </div>
  );
}
