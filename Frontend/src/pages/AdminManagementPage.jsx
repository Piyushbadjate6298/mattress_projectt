import AdminTable from '../components/admin/AdminTable.jsx';
import SimpleChart from '../components/admin/SimpleChart.jsx';

const rows = {
  products: [
    { id: 1, name: 'Somnera Orthopedic Lux', status: 'Active', price: '₹24,999' },
    { id: 2, name: 'Somnera Memory Cloud', status: 'Active', price: '₹29,999' }
  ],
  categories: [
    { id: 1, name: 'Orthopedic', status: 'Active', price: '-' },
    { id: 2, name: 'Memory Foam', status: 'Active', price: '-' }
  ],
  orders: [
    { id: 1, name: 'SMN-1001', status: 'Packed', price: '₹32,999' },
    { id: 2, name: 'SMN-1002', status: 'Delivered', price: '₹24,999' }
  ],
  customers: [
    { id: 1, name: 'Ritika Sharma', status: 'Premium', price: '2 orders' },
    { id: 2, name: 'Amit Verma', status: 'New', price: '1 order' }
  ],
  coupons: [
    { id: 1, name: 'SLEEP10', status: 'Active', price: '10%' },
    { id: 2, name: 'FOAM15', status: 'Draft', price: '15%' }
  ],
  reviews: [
    { id: 1, name: 'Memory Cloud Review', status: 'Pending', price: '5 stars' },
    { id: 2, name: 'Hybrid Elite Review', status: 'Approved', price: '4.5 stars' }
  ],
  leads: [
    { id: 1, name: 'Dealer Inquiry', status: 'New', price: 'Delhi' },
    { id: 2, name: 'Distributor Inquiry', status: 'Contacted', price: 'Mumbai' }
  ],
  media: [
    { id: 1, name: 'Bedroom Hero', status: 'Uploaded', price: 'Image' },
    { id: 2, name: 'Factory Video', status: 'Processing', price: 'Video' }
  ]
};

export default function AdminManagementPage({ type = 'products' }) {
  const title = `${type.charAt(0).toUpperCase()}${type.slice(1)} Management`;

  if (type === 'analytics') {
    return (
      <div>
        <h1 className="font-heading text-4xl font-extrabold">Analytics Dashboard</h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <SimpleChart label="Sales" data={[{ label: 'W1', value: 50 }, { label: 'W2', value: 72 }, { label: 'W3', value: 61 }, { label: 'W4', value: 88 }]} />
          <SimpleChart label="Orders" data={[{ label: 'W1', value: 22 }, { label: 'W2', value: 35 }, { label: 'W3', value: 29 }, { label: 'W4', value: 46 }]} />
          <SimpleChart label="Customers" data={[{ label: 'W1', value: 90 }, { label: 'W2', value: 130 }, { label: 'W3', value: 170 }, { label: 'W4', value: 210 }]} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-4xl font-extrabold">{title}</h1>
      <div className="mt-8">
        <AdminTable title={title} columns={['Name', 'Status', 'Price']} rows={rows[type] || rows.products} />
      </div>
    </div>
  );
}
