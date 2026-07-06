import { Link } from 'react-router-dom';
import { FiEye, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import Button from './Button.jsx';
import Rating from './Rating.jsx';
import { addToCart } from '../../redux/slices/cartSlice.js';
import { toggleWishlist } from '../../redux/slices/wishlistSlice.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

export default function ProductCard({ product, onQuickView }) {
  const dispatch = useDispatch();
  const isWishlisted = useSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <article className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-luxury">
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-section">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary shadow">
              {product.badge}
            </span>
          )}
          <div className="absolute right-4 top-4 flex gap-2">
            <button
              type="button"
              className="focus-ring rounded-full bg-white p-2 text-primary shadow hover:text-gold"
              onClick={(event) => {
                event.preventDefault();
                onQuickView?.(product);
              }}
              aria-label="Quick view"
            >
              <FiEye />
            </button>
            <button
              type="button"
              className={`focus-ring rounded-full bg-white p-2 shadow hover:text-gold ${isWishlisted ? 'text-gold' : 'text-primary'}`}
              onClick={(event) => {
                event.preventDefault();
                handleWishlist();
              }}
              aria-label="Toggle wishlist"
            >
              <FiHeart className={isWishlisted ? 'fill-current' : ''} />
            </button>
          </div>
        </div>
      </Link>
      <div className="p-5">
        <p className="text-sm font-semibold text-gold">{product.category}</p>
        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-2 font-heading text-xl font-bold text-primary hover:text-gold">
            {product.name}
          </h3>
        </Link>
        <div className="mt-3">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-lg font-extrabold text-primary">{formatCurrency(product.price)}</p>
          <Button variant="gold" size="sm" onClick={handleAddToCart}>
            <FiShoppingBag /> Add
          </Button>
        </div>
      </div>
    </article>
  );
}
