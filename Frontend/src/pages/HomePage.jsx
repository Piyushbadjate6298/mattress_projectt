import FeaturedProducts from '../components/home/FeaturedProducts.jsx';
import FactoryOverview from '../components/home/FactoryOverview.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import Newsletter from '../components/home/Newsletter.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import PartnerBenefits from '../components/franchise/PartnerBenefits.jsx';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <FactoryOverview />
      <section className="section-padding bg-white">
        <div className="container-luxury grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Business Network</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-4xl">
              Built for customers, franchise partners, dealers and distributors.
            </h2>
            <p className="mt-5 text-slate-600">
              Somnera starts with a premium customer journey and is structured for future
              lead management, dashboards, commerce flows and business modules.
            </p>
          </div>
          <PartnerBenefits />
        </div>
      </section>
      <Newsletter />
    </>
  );
}
