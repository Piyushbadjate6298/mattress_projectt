import LeadForm from '../components/forms/LeadForm.jsx';

export default function ContactPage() {
  return (
    <section className="section-padding bg-section">
      <div className="container-luxury">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Contact Module</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold">Contact Somnera</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div className="space-y-6">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold">Contact Information</h2>
              <p className="mt-3 text-slate-600">Phone: +91 98765 43210</p>
              <p className="text-slate-600">Email: hello@somnera.com</p>
              <p className="text-slate-600">Showroom: Premium Sleep Avenue, India</p>
            </div>
            <div className="overflow-hidden rounded-lg bg-white shadow-sm">
              
            </div>
          </div>
          <LeadForm defaultInterest="customer" />
        </div>
      </div>
    </section>
  );
}
