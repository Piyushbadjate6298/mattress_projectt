import LeadForm from '../components/forms/LeadForm.jsx';
import PartnerBenefits from '../components/franchise/PartnerBenefits.jsx';

export default function FranchisePage() {
  return (
    <section className="section-padding bg-section">
      <div className="container-luxury grid gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Franchise Module</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold">Start a Somnera franchise.</h1>
          <p className="mt-5 max-w-2xl text-slate-600">
            Capture qualified franchise enquiries with a reusable lead form and business benefit
            blocks ready for CRM/API integration.
          </p>
          <div className="mt-8">
            <PartnerBenefits />
          </div>
        </div>
        <LeadForm defaultInterest="franchise" />
      </div>
    </section>
  );
}
