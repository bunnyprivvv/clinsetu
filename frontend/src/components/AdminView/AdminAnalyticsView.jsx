import React from 'react';
import { BarChart3, TrendingUp, Clock, FileText, CheckCircle2, ShieldCheck, Users, Globe, Database, Award } from 'lucide-react';

export default function AdminAnalyticsView() {
  const metrics = [
    { label: "Today's OPD Patients", value: "184 Patients", change: "+18% vs Yesterday", icon: Users },
    { label: "Completed Histories", value: "172 Completed", change: "93.4% Success Rate", icon: CheckCircle2 },
    { label: "Avg Prep Time", value: "2.3 minutes", change: "Saved 6.2 min/patient", icon: Clock },
    { label: "Documents Processed", value: "412 Reports", change: "94.8% OCR Field Acc.", icon: FileText },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">SwasthSetu — Hospital Operations & Analytics</h2>
          <p className="text-xs text-slate-500 font-medium">Hospital OPD Throughput, Language Usage, and DISHA Audit Trail</p>
        </div>
        <span className="badge-verified font-bold">Live Hospital System</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase">{m.label}</span>
                <Icon className="w-5 h-5 text-sky-600" />
              </div>
              <div className="text-2xl font-black text-slate-900">{m.value}</div>
              <div className="text-[11px] text-emerald-700 font-bold">{m.change}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-600" /> Regional Language Distribution
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Marathi (मराठी)</span>
                <span>42% (77 Patients)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-600 h-full w-[42%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Hindi (हिंदी)</span>
                <span>38% (70 Patients)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-600 h-full w-[38%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <span>Gujarati (ગુજરાતી)</span>
                <span>20% (37 Patients)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-600 h-full w-[20%]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-600" /> DISHA & HIPAA Audit Logs
          </h3>
          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between">
              <div>
                <span className="font-bold text-sky-700">PATIENT_CONSENT_GRANTED</span>
                <p className="text-[10px] text-slate-500 font-sans">Patient Rameshchandra Patil (mr)</p>
              </div>
              <span className="text-[10px] text-slate-400">19:40:12</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between">
              <div>
                <span className="font-bold text-emerald-700">DOCTOR_VERIFIED_SENT_HIS</span>
                <p className="text-[10px] text-slate-500 font-sans">Dr. Vikram Kulkarni (doc-201)</p>
              </div>
              <span className="text-[10px] text-slate-400">19:42:08</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
