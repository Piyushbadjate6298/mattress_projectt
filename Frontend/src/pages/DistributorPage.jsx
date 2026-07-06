import LeadForm from '../components/forms/LeadForm.jsx';

export default function DistributorPage() {
  return (
    <section className="section-padding bg-section">
      <div className="container-luxury grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Distributor Module</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold">Expand with Somnera distribution.</h1>
          <p className="mt-5 max-w-2xl text-slate-600">
            Distributor screens are organized for future order volume, territory and lead pipeline
            features while keeping the public enquiry flow active now.
          </p>
        </div>
        <LeadForm defaultInterest="distributor" />
      </div>
    </section>
  );
}
