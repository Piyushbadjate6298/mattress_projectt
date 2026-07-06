import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Rating from '../common/Rating.jsx';
import { testimonials } from '../../data/products.js';

export default function Testimonials() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-luxury">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Testimonials</p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-4xl">Loved by customers and partners.</h2>
        <div className="mt-10">
          <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3600 }} pagination={{ clickable: true }} spaceBetween={24} breakpoints={{ 0: { slidesPerView: 1 }, 900: { slidesPerView: 2 } }}>
            {testimonials.map((review) => (
              <SwiperSlide key={review.name} className="pb-12">
                <article className="rounded-lg border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <Rating value={review.rating} />
                  <p className="mt-5 text-lg leading-8 text-slate-100">"{review.text}"</p>
                  <p className="mt-6 font-heading text-xl font-bold">{review.name}</p>
                  <p className="text-sm text-slate-300">{review.city}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
