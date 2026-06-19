import { NavLink, Outlet } from 'react-router-dom';

export function AdminLayout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`;

  return (
    <div className="grid gap-6 md:grid-cols-[200px_1fr]">
      <aside className="card h-fit p-3">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">Administracao</p>
        <nav className="space-y-1">
          <NavLink to="/admin/products" className={linkClass}>
            Produtos
          </NavLink>
          <NavLink to="/admin/categories" className={linkClass}>
            Categorias
          </NavLink>
          <NavLink to="/admin/users" className={linkClass}>
            Usuarios
          </NavLink>
          <NavLink to="/admin/trash" className={linkClass}>
            Lixeira
          </NavLink>
        </nav>
      </aside>
      <section>
        <Outlet />
      </section>
    </div>
  );
}
