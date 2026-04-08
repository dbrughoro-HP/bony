import { LayoutDashboard, User, Settings, LogOut } from "lucide-react";
import Link from 'next/link'; // Add this import at the top

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col fixed h-full">
        <div className="p-6 text-xl font-bold text-indigo-600">SaaS.io</div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem icon={<User size={20} />} label="Customers" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 text-slate-500 hover:text-red-600 transition-colors w-full px-2 py-2">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="font-semibold text-slate-700">Dashboard</h1>
          <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200" />
        </header>
        <section className="p-8">{children}</section>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
      active ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
    }`}>
      {icon}
      <span className="font-medium">{label}</span>
    </div>
  );
}