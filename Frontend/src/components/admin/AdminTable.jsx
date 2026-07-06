import Button from '../common/Button.jsx';

export default function AdminTable({ title, columns = [], rows = [], actions = true }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-bold">{title}</h2>
        <Button variant="gold" size="sm">Add {title.replace(' Management', '')}</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-section text-slate-500">
            <tr>
              {columns.map((column) => <th key={column} className="px-4 py-3 font-bold">{column}</th>)}
              {actions && <th className="px-4 py-3 font-bold">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column} className="px-4 py-4">{row[column.toLowerCase()] || '-'}</td>
                ))}
                {actions && (
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">Delete</Button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
