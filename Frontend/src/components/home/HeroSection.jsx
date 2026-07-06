import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { heroSlides } from '../../data/products.js';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 4200 }} loop pagination={{ clickable: true }}>
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative min-h-[calc(100vh-80px)]">
              <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/20" />
              <div className="container-luxury relative flex min-h-[calc(100vh-80px)] items-center py-16">
                <div className="max-w-2xl">
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-gold">
                    Somnera Mattresses & Foam
                  </p>
                  <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">{slide.subtitle}</p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link to={slide.href}>
                      <Button variant="gold" size="lg">{slide.cta}</Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="outline" size="lg" className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary">
                        Request Callback
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
