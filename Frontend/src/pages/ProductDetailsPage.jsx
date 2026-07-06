import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import Button from '../components/common/Button.jsx';
import Rating from '../components/common/Rating.jsx';
import ProductCard from '../components/common/ProductCard.jsx';
import { featuredProducts } from '../data/products.js';
import { addToCart } from '../redux/slices/cartSlice.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const product = featuredProducts.find((item) => item.slug === slug) || featuredProducts[0];
  const [activeImage, setActiveImage] = useState(product.gallery?.[0] || product.image);
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const relatedProducts = useMemo(
    () => featuredProducts.filter((item) => item.id !== product.id),
    [product.id]
  );

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        ...selectedVariant,
        price: selectedVariant?.price || product.price,
        cartKey: `${product.id}-${selectedVariant?.size}-${selectedVariant?.thickness}`
      })
    );
    toast.success(`${product.name} added to cart`);
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Mattresses', href: '/products' },
            { label: product.name }
          ]}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="group overflow-hidden rounded-lg bg-section">
              <img src={activeImage} alt={product.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110" />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery?.map((image) => (
                <button key={image} type="button" onClick={() => setActiveImage(image)} className="focus-ring overflow-hidden rounded-lg border border-slate-200">
                  <img src={image} alt={`${product.name} thumbnail`} className="h-20 w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{product.category}</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold md:text-5xl">{product.name}</h1>
            <div className="mt-5">
              <Rating value={product.rating} reviews={product.reviews} />
            </div>
            <p className="mt-6 text-3xl font-extrabold">{formatCurrency(product.price)}</p>
            <p className="mt-6 leading-8 text-slate-600">
              A premium comfort profile with breathable foam layers, dependable support and a
              refined finish. Variant, size and inventory integrations can plug into this page
              during the next build phases.
            </p>
            <div className="mt-6 rounded-lg border border-slate-100 bg-section p-5">
              <p className="font-heading text-lg font-bold">Select Variant</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {product.variants?.map((variant) => (
                  <button
                    key={`${variant.size}-${variant.thickness}`}
                    type="button"
                    className={`focus-ring rounded-lg border p-4 text-left ${selectedVariant === variant ? 'border-gold bg-white shadow-sm' : 'border-slate-200 bg-white'}`}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    <span className="block font-bold">{variant.size}</span>
                    <span className="text-sm text-slate-500">{variant.thickness}</span>
                    <span className="mt-2 block font-extrabold">{formatCurrency(variant.price)}</span>
                    <span className={variant.stock > 5 ? 'text-sm text-success' : 'text-sm text-red-600'}>
                      {variant.stock} in stock
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="gold" size="lg" onClick={handleAddToCart}>Add to Cart</Button>
              <Button variant="outline" size="lg">Request Callback</Button>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <div className="rounded-lg bg-section p-6">
            <h2 className="font-heading text-xl font-bold">Features</h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              {product.features.map((feature) => <li key={feature}>• {feature}</li>)}
            </ul>
          </div>
          <div className="rounded-lg bg-section p-6">
            <h2 className="font-heading text-xl font-bold">Specifications</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4">
                  <dt className="capitalize text-slate-500">{key}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-lg bg-section p-6">
            <h2 className="font-heading text-xl font-bold">Reviews</h2>
            <div className="mt-4 space-y-4">
              {product.customerReviews.map((review) => (
                <div key={review.name}>
                  <Rating value={review.rating} />
                  <p className="mt-2 text-sm text-slate-600">{review.text}</p>
                  <p className="mt-1 text-sm font-bold">{review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14">
          <h2 className="font-heading text-3xl font-extrabold">Related Products</h2>
          <div className="mt-8">
            <Swiper modules={[Navigation]} navigation spaceBetween={24} breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
              {relatedProducts.map((item) => (
                <SwiperSlide key={item.id} className="pb-4">
                  <ProductCard product={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
