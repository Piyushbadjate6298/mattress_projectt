import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { featuredProducts } from '../data/products.js';

export default function CustomerDashboardPage() {
  const user = useSelector((state) => state.auth.user);
  const wishlist = useSelector((state) => state.wishlist.items);

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Customer Dashboard</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold">Welcome, {user?.name || 'Customer'}</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {['Orders: 2', 'Wishlist: ' + wishlist.length, 'Warranty: 1 active'].map((item) => (
            <div key={item} className="rounded-lg bg-white p-6 shadow-sm">
              <p className="font-heading text-2xl font-extrabold">{item}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-3 rounded-lg bg-white p-5 shadow-sm">
            {[
              ['My Profile', '/dashboard/profile'],
              ['My Orders', '/dashboard/orders'],
              ['Wishlist', '/dashboard/wishlist'],
              ['Saved Addresses', '/dashboard/addresses'],
              ['Warranty Registration', '/dashboard/warranty']
            ].map(([label, href]) => (
              <Link key={href} to={href} className="block rounded-lg px-4 py-3 font-semibold hover:bg-section">{label}</Link>
            ))}
          </aside>
          <div className="space-y-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold">Profile Overview</h2>
              <p className="mt-3 text-slate-600">{user?.email || 'customer@somnera.com'}</p>
              <Link to="/dashboard/profile" className="mt-5 inline-flex"><Button variant="gold">Edit Profile</Button></Link>
            </div>
            <div>
              <h2 className="mb-5 font-heading text-xl font-bold">Saved Products</h2>
              {wishlist.length ? <ProductGrid products={wishlist} /> : <ProductGrid products={featuredProducts.slice(0, 3)} />}
            </div>
            <EmptyState title="Order Timeline Ready" description="Order list, order details and timeline UI are available in dashboard subpages." />
          </div>
        </div>
      </div>
    </section>
  );
}
