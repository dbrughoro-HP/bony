import { User, Bell, Shield, CreditCard } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500">Manage your account settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">
        {/* Secondary Sidebar (Navigation) */}
        <nav className="flex flex-col gap-1">
          <SettingsTab icon={<User size={18} />} label="Public Profile" active />
          <SettingsTab icon={<Bell size={18} />} label="Notifications" />
          <SettingsTab icon={<Shield size={18} />} label="Security" />
          <SettingsTab icon={<CreditCard size={18} />} label="Billing" />
        </nav>

        {/* Form Area */}
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-6">Profile Information</h3>
            
            <div className="space-y-4">
              {/* Avatar Mockup */}
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-white shadow-sm flex items-center justify-center text-indigo-600 font-bold text-xl">
                  JD
                </div>
                <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                  Change avatar
                </button>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" defaultValue="John" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" defaultValue="Doe" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              {/* Bio Field */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Bio</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us a little about yourself..." 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="bg-red-50/50 border border-red-100 rounded-xl p-6">
            <h3 className="font-semibold text-red-900 mb-1">Delete Account</h3>
            <p className="text-sm text-red-700 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="text-sm font-semibold text-red-600 hover:text-red-700">
              Delete account permanently
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      active ? "bg-white text-indigo-600 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
    }`}>
      {icon}
      {label}
    </button>
  );
}