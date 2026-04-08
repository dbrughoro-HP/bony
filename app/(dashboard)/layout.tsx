"use client"; // This MUST be at the very top

import { useState, useEffect } from "react";
import { LayoutDashboard, User, Settings, LogOut, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname(); // This helps us highlight the current page
  const [isDark, setIsDark] = useState(false);

  // Dark Mode Logic
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogout = () => {
    // Redirects the user to the login page
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col fixed h-full transition-colors">
        <div className="p-6 text-xl font-bold text-indigo-600 dark:text-indigo-400">SaaS.io</div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem 
            href="/" 
            icon={<LayoutDashboard size={20} />} 
            label="Overview" 
            active={pathname === "/"} 
          />
          <NavItem 
            href="/customers" 
            icon={<User size={20} />} 
            label="Customers" 
            active={pathname === "/customers"} 
          />
          <NavItem 
            href="/settings" 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={pathname === "/settings"} 
          />
        </nav>

        {/* Bottom Actions: Dark Mode & Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span className="font-medium">{isDark ? "Light Mode" : "Dark Mode"}</span>
          </button>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors w-full px-3 py-2"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10 transition-colors">
          <h1 className="font-semibold text-slate-700 dark:text-slate-200 capitalize">
            {pathname === "/" ? "Dashboard" : pathname.replace("/", "")}
          </h1>
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 border border-indigo-200 dark:border-indigo-700" />
        </header>
        
        <section className="p-8 text-slate-900 dark:text-slate-100 min-h-screen">
          {children}
        </section>
      </main>
    </div>
  );
}

// Reusable Navigation Item Component
function NavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link 
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
        active 
          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" 
          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}