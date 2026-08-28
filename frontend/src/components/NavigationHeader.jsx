import React from 'react';
import { Stethoscope, User, Users, BarChart3, Award, HeartPulse, Lock, ShieldCheck } from 'lucide-react';

export default function NavigationHeader({ currentRole, setRole }) {
  const roles = [
    { id: 'patient', label: 'Patient Experience', icon: User, badge: 'Low-Literacy Kiosk' },
    { id: 'doctor', label: 'Doctor Dashboard', icon: Stethoscope, badge: '5-Sec Summary' },
    { id: 'nurse', label: 'OPD Nurse Station', icon: Users, badge: 'Queue Monitor' },
    { id: 'admin', label: 'Hospital Operations', icon: BarChart3, badge: 'Analytics & Audits' },
    { id: 'research', label: 'Research & Benchmark', icon: Award, badge: 'Competitors' },
  ];

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-[41px] z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">SwasthSetu</h1>
              <span className="bg-sky-100 text-sky-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-sky-300">
                HOSPITAL OPD INTAKE
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Your health story, ready for your doctor.
            </p>
          </div>
        </div>

        {/* Role Navigation */}
        <nav className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto max-w-full">
          {roles.map((r) => {
            const Icon = r.icon;
            const isActive = currentRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{r.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
