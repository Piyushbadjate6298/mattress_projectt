import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Input from '../components/common/Input.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import { removeFromCart, updateQuantity } from '../redux/slices/cartSlice.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <h1 className="font-heading text-4xl font-extrabold">Shopping Cart</h1>
        {!items.length ? (
          <div className="mt-8">
            <EmptyState
              title="Your cart is empty"
              description="Explore Somnera mattresses and add your preferred comfort profile."
              actionLabel="View Mattresses"
              onAction={() => {
                window.location.href = '/products';
              }}
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.cartKey || item.id} className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h2 className="font-heading text-lg font-bold">{item.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">{item.size} • {item.thickness}</p>
                    <p className="mt-2 font-bold">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => dispatch(updateQuantity({ key: item.cartKey || item.id, quantity: item.quantity - 1 }))}><FiMinus /></Button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <Button variant="outline" size="sm" onClick={() => dispatch(updateQuantity({ key: item.cartKey || item.id, quantity: item.quantity + 1 }))}><FiPlus /></Button>
                    <Button variant="ghost" size="sm" onClick={() => dispatch(removeFromCart(item.cartKey || item.id))}><FiTrash2 /></Button>
                  </div>
                </div>
              ))}
              <div className="rounded-lg bg-white p-5 shadow-sm">
                <p className="font-heading text-lg font-bold">Coupon</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <Input placeholder="Enter coupon code" />
                  <Button variant="gold" onClick={() => toast.success('Coupon UI ready for API integration')}>Apply</Button>
                </div>
              </div>
            </div>
            <CartSummary items={items} />
          </div>
        )}
      </div>
    </section>
  );
}
