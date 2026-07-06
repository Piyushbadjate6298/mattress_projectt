import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Input from '../components/common/Input.jsx';
import Textarea from '../components/common/Textarea.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { featuredProducts } from '../data/products.js';

export default function DashboardSubPage({ type = 'profile' }) {
  const { register, handleSubmit } = useForm();
  const onSubmit = () => toast.success(`${type} UI submitted`);

  const titleMap = {
    profile: 'My Profile',
    orders: 'My Orders',
    wishlist: 'Wishlist',
    addresses: 'Saved Addresses',
    warranty: 'Warranty Registration'
  };

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <h1 className="font-heading text-4xl font-extrabold">{titleMap[type]}</h1>
        {type === 'profile' && (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
            <Input label="Full Name" {...register('name')} />
            <Input label="Mobile" {...register('phone')} />
            <Input label="Email" type="email" {...register('email')} />
            <Input label="Date of Birth" type="date" {...register('dob')} />
            <Button type="submit" variant="gold">Save Profile</Button>
          </form>
        )}
        {type === 'orders' && (
          <div className="mt-8 space-y-4">
            {['SMN-1001', 'SMN-1002'].map((order, index) => (
              <div key={order} className="rounded-lg bg-white p-6 shadow-sm">
                <div className="flex flex-wrap justify-between gap-3">
                  <h2 className="font-heading text-xl font-bold">Order {order}</h2>
                  <span className="rounded-full bg-success/10 px-3 py-1 text-sm font-bold text-success">{index ? 'Delivered' : 'In Transit'}</span>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-4">
                  {['Placed', 'Packed', 'Shipped', index ? 'Delivered' : 'Out for delivery'].map((step) => (
                    <div key={step} className="rounded-lg bg-section p-3 text-sm font-semibold">{step}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {type === 'wishlist' && <div className="mt-8"><ProductGrid products={featuredProducts.slice(0, 3)} /></div>}
        {type === 'addresses' && (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
            <Input label="Address Label" {...register('label')} />
            <Input label="Pincode" {...register('pincode')} />
            <Textarea label="Full Address" className="md:col-span-2" {...register('address')} />
            <Button type="submit" variant="gold">Save Address</Button>
          </form>
        )}
        {type === 'warranty' && (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
            <Input label="Product Serial Number" {...register('serial')} />
            <Input label="Purchase Date" type="date" {...register('date')} />
            <Input label="Invoice Upload" type="file" {...register('invoice')} />
            <Button type="submit" variant="gold">Register Warranty</Button>
          </form>
        )}
        {!titleMap[type] && <EmptyState title="Dashboard section ready" />}
      </div>
    </section>
  );
}
