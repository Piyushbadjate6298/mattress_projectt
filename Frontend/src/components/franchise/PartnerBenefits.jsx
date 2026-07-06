const benefits = [
  'Premium brand positioning and product training',
  'Catalog, dealer and distributor modules ready for expansion',
  'Lead management structure for sales follow-up',
  'Responsive customer journey across devices'
];

export default function PartnerBenefits() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {benefits.map((benefit) => (
        <div key={benefit} className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
          <p className="font-semibold text-primary">{benefit}</p>
        </div>
      ))}
    </div>
  );
}
