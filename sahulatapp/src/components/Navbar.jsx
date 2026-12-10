import React from 'react';
import { Sparkles, User, Wrench, ShieldCheck, Database } from 'lucide-react';

export default function Navbar({ activeRole, setActiveRole, isLiveSupabase }) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Sahulat</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Verified Home Services
            </span>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          {[
            { id: 'customer', label: 'Customer', icon: User },
            { id: 'provider', label: 'Provider', icon: Wrench },
            { id: 'admin', label: 'Admin', icon: ShieldCheck },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveRole(id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeRole === id
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                            }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Supabase Status */}
        <div className="hidden md:flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border bg-slate-50 border-slate-200 text-slate-700">
          <Database className={`w-3.5 h-3.5 ${isLiveSupabase ? 'text-emerald-600' : 'text-amber-500'}`} />
          <span>{isLiveSupabase ? 'Supabase Live + RLS' : 'RLS Sandbox Mode'}</span>
        </div>
      </div>
    </header>
  );
}


