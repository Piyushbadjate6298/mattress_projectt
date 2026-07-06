import MetricCard from '../components/admin/MetricCard.jsx';
import SimpleChart from '../components/admin/SimpleChart.jsx';

const metrics = [
  { label: 'Leads', value: '128', note: 'Franchise, dealer and distributor' },
  { label: 'Orders', value: '42', note: 'Demo commerce pipeline' },
  { label: 'Products', value: '18', note: 'Catalog ready for APIs' },
  { label: 'Revenue', value: '₹8.4L', note: 'Monthly sales' },
  { label: 'Customers', value: '640', note: 'Registered users' }
];

export default function AdminDashboardPage() {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Admin Dashboard</p>
      <h1 className="mt-3 font-heading text-4xl font-extrabold">Somnera Control Center</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <SimpleChart label="Sales" data={[{ label: 'Jan', value: 42 }, { label: 'Feb', value: 58 }, { label: 'Mar', value: 74 }, { label: 'Apr', value: 63 }]} />
        <SimpleChart label="Orders" data={[{ label: 'Jan', value: 18 }, { label: 'Feb', value: 31 }, { label: 'Mar', value: 42 }, { label: 'Apr', value: 36 }]} />
        <SimpleChart label="Customers" data={[{ label: 'Jan', value: 120 }, { label: 'Feb', value: 180 }, { label: 'Mar', value: 240 }, { label: 'Apr', value: 290 }]} />
      </div>
      <div className="mt-8 rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold">Lead Management Preview</h2>
        <p className="mt-3 text-slate-600">
          The admin module is routed, protected and ready for tables, lead statuses, team assignment
          and product management workflows.
        </p>
      </div>
    </div>
  );
}
