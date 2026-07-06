import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useState } from 'react';
import Modal from '../common/Modal.jsx';
import ProductCard from '../common/ProductCard.jsx';
import Button from '../common/Button.jsx';
import { featuredProducts } from '../../data/products.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

export default function FeaturedProducts() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Collection</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-4xl">
              Premium Mattress Range
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            A scalable product catalog component ready for variants, filters and commerce APIs.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={24}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {featuredProducts.map((product) => (
            <SwiperSlide key={product.id} className="pb-12">
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </SwiperSlide>
          ))}
        </Swiper>

        <Modal
          isOpen={Boolean(quickViewProduct)}
          title={quickViewProduct?.name}
          onClose={() => setQuickViewProduct(null)}
        >
          {quickViewProduct && (
            <div className="grid gap-5 sm:grid-cols-[160px_1fr]">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} className="h-40 w-full rounded-lg object-cover" />
              <div>
                <p className="text-sm font-semibold text-gold">{quickViewProduct.category}</p>
                <p className="mt-2 text-2xl font-extrabold">{formatCurrency(quickViewProduct.price)}</p>
                <p className="mt-3 text-sm text-slate-600">{quickViewProduct.features?.join(' • ')}</p>
                <a href={`/products/${quickViewProduct.slug}`} className="mt-5 inline-flex">
                  <Button variant="gold">View Details</Button>
                </a>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
