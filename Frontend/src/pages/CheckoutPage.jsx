import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Select from '../components/common/Select.jsx';
import Textarea from '../components/common/Textarea.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';

export default function CheckoutPage() {
  const items = useSelector((state) => state.cart.items);
  const { register, handleSubmit } = useForm();

  const onSubmit = () => {
    toast.success('Checkout UI submitted. Razorpay integration ready.');
  };

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Checkout</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold">Complete your order</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold">Customer Details</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Input label="Full Name" {...register('name', { required: true })} />
                <Input label="Mobile Number" {...register('phone', { required: true })} />
                <Input label="Email" type="email" {...register('email', { required: true })} />
                <Select label="Payment Selection" options={[{ label: 'Razorpay', value: 'razorpay' }, { label: 'Cash on Delivery', value: 'cod' }]} {...register('payment')} />
              </div>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold">Delivery Address</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Input label="City" {...register('city')} />
                <Input label="Pincode" {...register('pincode')} />
                <Textarea label="Address Form" className="md:col-span-2" {...register('address')} />
              </div>
            </div>
            <Button type="submit" variant="gold" size="lg">Pay Securely with Razorpay</Button>
          </div>
          <CartSummary items={items} />
        </form>
      </div>
    </section>
  );
}
