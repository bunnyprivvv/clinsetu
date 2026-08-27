import React, { useState } from 'react';
import { Users, Clock, CheckCircle2, AlertCircle, FilePlus, Search, UserPlus, RefreshCw } from 'lucide-react';

export default function StaffNurseView() {
  const [opdQueue, setOpdQueue] = useState([
    { token: 'A-42', name: 'Rameshchandra Patil', age: 65, gender: 'M', mode: 'Voice + Doc Scan', lang: 'Marathi', status: 'Completed', timeMin: 2.4, docsCount: 3 },
    { token: 'A-43', name: 'Sunita Sharma', age: 48, gender: 'F', mode: 'Voice', lang: 'Hindi', status: 'In Progress', timeMin: 1.8, docsCount: 1 },
    { token: 'A-44', name: 'Anil Kumar Patel', age: 72, gender: 'M', mode: 'Touchscreen + Voice', lang: 'Gujarati', status: 'Waiting Kiosk', timeMin: 0.5, docsCount: 2 },
    { token: 'A-45', name: 'Lakshmi Devi', age: 58, gender: 'F', mode: 'Voice', lang: 'Telugu', status: 'Waiting Kiosk', timeMin: 0, docsCount: 0 },
  ]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">OPD Staff & Nurse Assistance Station</h2>
            <p className="text-xs text-slate-500 font-medium">Monitor patient history progress, assist low-literacy patients, and check paper document scan queues.</p>
          </div>
        </div>
        <button
          onClick={() => alert("Simulating new patient check-in...")}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Register New OPD Patient
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs text-slate-500 font-bold uppercase">Total OPD Patients Today</div>
          <div className="text-2xl font-black text-slate-900">42</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs text-slate-500 font-bold uppercase">Histories Completed</div>
          <div className="text-2xl font-black text-emerald-600">38</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs text-slate-500 font-bold uppercase">Average Completion Time</div>
          <div className="text-2xl font-black text-teal-600">2.3 Min</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs text-slate-500 font-bold uppercase">Documents Scanned</div>
          <div className="text-2xl font-black text-sky-600">114</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Live Pre-Consultation OPD Queue</h3>
          <span className="text-xs text-slate-500 font-medium">Real-time status monitor</span>
        </div>
        <div className="divide-y divide-slate-200 text-xs">
          {opdQueue.map((pat) => (
            <div key={pat.token} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center">
                  {pat.token}
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">{pat.name} ({pat.age}Y/{pat.gender})</div>
                  <div className="text-slate-500 text-[11px]">Mode: {pat.mode} • Language: {pat.lang}</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-semibold text-slate-700">{pat.docsCount} Scanned Papers</div>
                  <div className="text-[10px] text-slate-400">{pat.timeMin} min duration</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  pat.status === 'Completed' ? 'badge-verified' : 'badge-warning'
                }`}>
                  {pat.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
