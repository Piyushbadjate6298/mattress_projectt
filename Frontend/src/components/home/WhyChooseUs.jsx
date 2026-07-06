import { FiAward, FiLayers, FiShield, FiSmile, FiTool } from 'react-icons/fi';

const reasons = [
  { icon: FiLayers, title: 'Premium Foam', text: 'High-density comfort layers crafted for long-term sleep quality.' },
  { icon: FiTool, title: 'Orthopedic Support', text: 'Balanced support to help maintain natural spine alignment.' },
  { icon: FiShield, title: 'Warranty', text: 'Strong warranty coverage for complete buying confidence.' },
  { icon: FiSmile, title: 'Comfort', text: 'Responsive feel across memory foam, hybrid and luxury foam ranges.' },
  { icon: FiAward, title: 'Durability', text: 'Anti-sag construction and quality-tested materials.' }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Why Choose Us</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-4xl">Premium comfort with reliable engineering.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-lg border border-slate-100 bg-section p-5">
              <Icon className="text-3xl text-gold" />
              <h3 className="mt-4 font-heading text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
