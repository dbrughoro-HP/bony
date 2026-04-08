export default function OverviewPage() {
  return (
    <div className="space-y-6">
      {/* Grid of Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Revenue" value="$45,231.89" change="+20.1%" />
        <StatCard title="Active Subscriptions" value="+2,350" change="+180.1%" />
        <StatCard title="Sales" value="+12,234" change="+19%" />
      </div>

      {/* Big Card Placeholder for a Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-96 flex flex-col justify-center items-center text-slate-400">
        <p className="font-medium">Analytics Chart Visualization</p>
        <p className="text-sm">Install 'recharts' to render real data here</p>
      </div>
    </div>
  );
}

function StatCard({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <div className="flex items-baseline gap-2 mt-2">
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          {change}
        </span>
      </div>
    </div>
  );
}