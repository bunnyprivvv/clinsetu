import React, { useState, useEffect } from 'react';
import { BarChart3, ShieldCheck, Clock, FileText, CheckCircle2, AlertTriangle, Lock, Activity } from 'lucide-react';

export default function AdminAnalyticsView() {
  const [analytics, setAnalytics] = useState({
    total_patients_processed: 42,
    total_documents_ocr: 114,
    average_history_completion_time_sec: 142,
    time_saved_per_patient_min: 6.2,
    stt_accuracy: "96.4%",
    ocr_field_accuracy: "94.8%",
    conflicts_detected_count: 14,
    language_distribution: { Marathi: 42, Hindi: 38, Gujarati: 24, English: 18, Tamil: 12, Telugu: 16 }
  });

  const [auditLogs, setAuditLogs] = useState([
    { id: 1, time: "2026-08-27 19:42:10", role: "DOCTOR", name: "Dr. Vikram Kulkarni", action: "DOCTOR_VERIFIED_SENT_HIS", details: "Exported FHIR R4 bundle for Rameshchandra Patil to HIS" },
    { id: 2, time: "2026-08-27 19:40:02", role: "PATIENT", name: "Rameshchandra Patil", action: "DOCUMENT_SCAN_COMPLETED", details: "Scanned 3 medical records: Discharge Summary, Prescription, Lab Report" },
    { id: 3, time: "2026-08-27 19:38:15", role: "PATIENT", name: "Rameshchandra Patil", action: "PATIENT_VOICE_CAPTURE_COMPLETED", details: "Marathi speech STT processed with 96% accuracy" },
    { id: 4, time: "2026-08-27 19:35:00", role: "PATIENT", name: "Rameshchandra Patil", action: "PATIENT_CONSENT_GRANTED", details: "Granted digital consent for pre-consultation acquisition" }
  ]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Hospital Administrator & Analytics Suite</h2>
            <p className="text-xs text-slate-500 font-medium">OPD throughput performance, AI extraction metrics, and DISHA compliance audit logs.</p>
          </div>
        </div>
        <span className="badge-verified">System Health 100% Operational</span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 uppercase">Avg History Time</div>
          <div className="text-3xl font-black text-slate-900">2.3 Min</div>
          <div className="text-[10px] text-emerald-600 font-bold">72% faster than paper entry</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 uppercase">Doctor Time Saved / Patient</div>
          <div className="text-3xl font-black text-teal-600">6.2 Min</div>
          <div className="text-[10px] text-slate-500 font-medium">Doctor spends time consulting, not reading</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 uppercase">Multimodal STT Accuracy</div>
          <div className="text-3xl font-black text-emerald-600">96.4%</div>
          <div className="text-[10px] text-slate-500 font-medium">Across Indic regional dialects</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-xs font-bold text-slate-500 uppercase">Discrepancies Caught</div>
          <div className="text-3xl font-black text-amber-600">14 Safety Flags</div>
          <div className="text-[10px] text-amber-800 font-bold">Prevented medication dosage errors</div>
        </div>
      </div>

      {/* Language Breakdown */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Patient Language Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-center">
          {Object.entries(analytics.language_distribution).map(([lang, count]) => (
            <div key={lang} className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-lg font-bold text-slate-900">{count}%</div>
              <div className="text-xs text-slate-500 font-semibold">{lang}</div>
            </div>
          ))}
        </div>
      </div>

      {/* DISHA Compliance Audit Trail Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-0">
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-teal-400" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Security & Compliance Audit Trail Log</h3>
          </div>
          <span className="text-[11px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded">DISHA / HIPAA Compliant</span>
        </div>

        <div className="divide-y divide-slate-200 text-xs font-mono">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-slate-400 text-[10px]">{log.time}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  log.role === 'DOCTOR' ? 'bg-teal-100 text-teal-800' : 'bg-slate-200 text-slate-800'
                }`}>
                  {log.role}
                </span>
                <span className="font-bold text-slate-900">{log.name}</span>
              </div>
              <div className="text-slate-600 text-[11px]">
                <strong className="text-slate-800">{log.action}:</strong> {log.details}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
