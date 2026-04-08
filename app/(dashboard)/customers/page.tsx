import { MoreHorizontal, Search } from "lucide-react";

const customers = [
  { id: "1", name: "Olivia Martin", email: "olivia@email.com", status: "Active", spent: "$1,200.00" },
  { id: "2", name: "Jackson Lee", email: "jackson@email.com", status: "Pending", spent: "$0.00" },
  { id: "3", name: "Isabella Nguyen", email: "isabella@email.com", status: "Active", spent: "$450.00" },
  { id: "4", name: "William Kim", email: "will@email.com", status: "Inactive", spent: "$2,300.00" },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Customers</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
          Add Customer
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Search Bar inside table */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-2 text-slate-400">
          <Search size={18} />
          <input placeholder="Filter customers..." className="bg-transparent outline-none text-sm w-full text-slate-600" />
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
            <tr>
              <th className="px-6 py-3 font-medium">Customer</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Total Spent</th>
              <th className="px-6 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{user.name}</div>
                  <div className="text-sm text-slate-500">{user.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    user.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 
                    user.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600 text-sm font-mono">{user.spent}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}