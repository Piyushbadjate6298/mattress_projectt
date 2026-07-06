import LeadForm from '../components/forms/LeadForm.jsx';

export default function DealerPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Dealer Module</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold">Partner as a Somnera dealer.</h1>
          <p className="mt-5 max-w-2xl text-slate-600">
            This module is prepared for dealer onboarding, lead assignment, territory mapping and
            product catalog access in later phases.
          </p>
        </div>
        <LeadForm defaultInterest="dealer" />
      </div>
    </section>
  );
}
