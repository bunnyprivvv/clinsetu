import React from 'react';
import { Stethoscope, User, Users, BarChart3, Award, HeartPulse, Lock, ShieldCheck } from 'lucide-react';

export default function NavigationHeader({ currentRole, setRole }) {
  const roles = [
    { id: 'patient', label: 'Patient Kiosk App', icon: User, badge: 'Low-Literacy UI' },
    { id: 'doctor', label: 'Doctor Dashboard', icon: Stethoscope, badge: 'Clinical Intelligence' },
    { id: 'nurse', label: 'OPD Nurse / Staff', icon: Users, badge: 'Workflow Monitoring' },
    { id: 'admin', label: 'Hospital Admin', icon: BarChart3, badge: 'Throughput & Audits' },
    { id: 'research', label: 'Research & Competitors', icon: Award, badge: 'DRiefcase / Eka / ABDM' },
  ];

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-[41px] z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">ClinSetu</h1>
              <span className="bg-teal-100 text-teal-800 text-[10px] font-extrabold px-2 py-0.5 rounded border border-teal-300">
                SIH 2026 PROTOTYPE
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Connecting every patient story to better clinical care.
            </p>
          </div>
        </div>

        {/* Role View Switcher */}
        <nav className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 overflow-x-auto max-w-full">
          {roles.map((r) => {
            const Icon = r.icon;
            const isActive = currentRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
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
