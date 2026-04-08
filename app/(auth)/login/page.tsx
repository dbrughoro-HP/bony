import { ArrowRight } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left Side: The Form */}
      <div className="flex flex-col justify-center items-center p-8 bg-white">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 mt-2">Please enter your details to sign in</p>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email address</label>
              <input 
                type="email" 
                placeholder="you@company.com"
                className="w-full px-4 py-3 mt-1 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 mt-1 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
              Sign in <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Right Side: The "Vibe" (Visuals) */}
      <div className="hidden md:flex bg-indigo-600 items-center justify-center p-12 text-white">
        <div className="max-w-md space-y-4">
          <div className="h-12 w-12 bg-white/20 rounded-lg backdrop-blur-sm" />
          <h2 className="text-4xl font-bold">Join 10,000+ teams managing their data with SaaS.io</h2>
          <p className="text-indigo-100 text-lg">"This dashboard changed the way we track our growth. Simply incredible."</p>
          <div className="flex items-center gap-3 pt-4">
            <div className="w-10 h-10 rounded-full bg-slate-200" />
            <div>
              <p className="font-semibold">Alex Rivera</p>
              <p className="text-sm text-indigo-200">CTO at TechFlow</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}