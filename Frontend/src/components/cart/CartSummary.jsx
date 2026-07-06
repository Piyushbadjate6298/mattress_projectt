import { formatCurrency } from '../../utils/formatCurrency.js';
import Button from '../common/Button.jsx';

export default function CartSummary({ items = [] }) {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.18);
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + gst + shipping;

  return (
    <aside className="rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="font-heading text-xl font-bold">Order Summary</h2>
      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-bold text-primary">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery</span>
          <span className="font-bold text-success">Free</span>
        </div>
        <div className="flex justify-between">
          <span>GST Summary</span>
          <span className="font-bold text-primary">{formatCurrency(gst)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping Summary</span>
          <span className="font-bold text-success">{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
        </div>
      </div>
      <div className="mt-5 flex justify-between border-t border-slate-100 pt-5 text-lg font-extrabold">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
      <a href="/checkout">
        <Button variant="gold" className="mt-6 w-full" disabled={!items.length}>
        Proceed to Checkout
        </Button>
      </a>
    </aside>
  );
}
