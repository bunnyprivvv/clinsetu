import React, { useState } from 'react';
import { Users, Clock, FileCheck, AlertCircle, RefreshCw, CheckCircle2, ChevronRight } from 'lucide-react';

export default function StaffNurseView() {
  const [opdQueue, setOpdQueue] = useState([
    { token: "A-42", name: "Rameshchandra Patil", age: 65, gender: "M", language: "Marathi", mode: "Voice", docs: 3, status: "Ready for Doctor", doctor: "Dr. Kulkarni (Room 4)" },
    { token: "A-43", name: "Sunita Sharma", age: 48, gender: "F", language: "Hindi", mode: "Touch", docs: 1, status: "In Intake Kiosk", doctor: "Dr. Mehta (Room 2)" },
    { token: "A-44", name: "Anil Kumar Patel", age: 72, gender: "M", language: "Gujarati", mode: "Voice", docs: 2, status: "Waiting in Queue", doctor: "Dr. Kulkarni (Room 4)" },
    { token: "A-45", name: "Priya Sundaram", age: 34, gender: "F", language: "Tamil", mode: "Touch", docs: 0, status: "Arrived", doctor: "Dr. Joshi (Room 1)" }
  ]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">SwasthSetu — OPD Nurse Queue Station</h2>
          <p className="text-xs text-slate-500 font-medium">Real-time OPD Patient Flow & Pre-Consultation History Status</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-verified font-bold">4 Active Tokens</span>
          <button className="bg-slate-100 hover:bg-slate-200 p-2 rounded-xl text-slate-700 text-xs font-bold flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Queue
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs font-medium border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
              <th className="p-4">TOKEN #</th>
              <th className="p-4">PATIENT NAME</th>
              <th className="p-4">LANGUAGE & MODE</th>
              <th className="p-4">DOCUMENTS</th>
              <th className="p-4">ASSIGNED ROOM</th>
              <th className="p-4">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800">
            {opdQueue.map((patient, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-black text-sky-700 text-sm">{patient.token}</td>
                <td className="p-4 font-bold text-slate-900">{patient.name} ({patient.age}{patient.gender})</td>
                <td className="p-4">{patient.language} • {patient.mode}</td>
                <td className="p-4 font-bold text-slate-700">{patient.docs} Reports Scanned</td>
                <td className="p-4 font-bold text-slate-900">{patient.doctor}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    patient.status === 'Ready for Doctor'
                      ? 'bg-emerald-100 text-emerald-800'
                      : patient.status === 'In Intake Kiosk'
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {patient.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
