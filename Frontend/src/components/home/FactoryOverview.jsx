import { FiPlay } from 'react-icons/fi';
import { factoryImages } from '../../data/products.js';

export default function FactoryOverview() {
  return (
    <section className="section-padding bg-section">
      <div className="container-luxury grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Factory Overview</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-4xl">Designed, layered and finished with care.</h2>
          <p className="mt-5 leading-8 text-slate-600">
            Somnera focuses on premium foam selection, precise layering, quality inspection and
            durable finishing. This section is ready for your real factory photos and brand video.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {factoryImages.map((image) => (
              <img key={image} src={image} alt="Somnera factory process" className="h-28 rounded-lg object-cover sm:h-36" />
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg shadow-luxury">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85" alt="Factory video preview" className="aspect-video w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-primary/35">
            <button type="button" className="focus-ring flex h-20 w-20 items-center justify-center rounded-full bg-gold text-3xl text-primary shadow-luxury" aria-label="Play factory overview video">
              <FiPlay />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
