import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-section text-primary">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-6 lg:block">
        <p className="font-heading text-2xl font-extrabold">SOMNERA</p>
        <nav className="mt-10 flex flex-col gap-2">
          {[
            ['Dashboard', '/admin'],
            ['Products', '/admin/products'],
            ['Categories', '/admin/categories'],
            ['Orders', '/admin/orders'],
            ['Customers', '/admin/customers'],
            ['Coupons', '/admin/coupons'],
            ['Reviews', '/admin/reviews'],
            ['Leads', '/admin/leads'],
            ['Media Library', '/admin/media'],
            ['Analytics', '/admin/analytics']
          ].map(([label, href]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-semibold ${isActive ? 'bg-primary text-white' : 'text-slate-600 hover:bg-section'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="lg:pl-64">
        <div className="container-luxury py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
