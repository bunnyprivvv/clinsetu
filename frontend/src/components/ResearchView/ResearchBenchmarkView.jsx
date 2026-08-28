import React from 'react';
import { Award, CheckCircle, XCircle, ShieldCheck, FileText, Globe } from 'lucide-react';

export default function ResearchBenchmarkView() {
  const competitors = [
    { feature: "Low-Literacy Multimodal Voice Intake", swasthsetu: true, dripcase: false, ekacare: false, abdm: false },
    { feature: "Scanned Paper Document OCR & Bounding Box", swasthsetu: true, dripcase: true, ekacare: false, abdm: false },
    { feature: "AI Medication Conflict Detection (Verbal vs Doc)", swasthsetu: true, dripcase: false, ekacare: false, abdm: false },
    { feature: "Reconstructed Temporal Clinical Timeline", swasthsetu: true, dripcase: false, ekacare: true, abdm: false },
    { feature: "5-Second Comprehension Doctor Summary", swasthsetu: true, dripcase: false, ekacare: false, abdm: false },
    { feature: "HL7 FHIR R4 & ABDM Sandbox Integration", swasthsetu: true, dripcase: false, ekacare: true, abdm: true }
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6 font-sans">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">SwasthSetu — Competitor Benchmark & Research Validation</h2>
          <p className="text-xs text-slate-500 font-medium">Validation Matrix & SIH 2026 Primary Research Survey Results</p>
        </div>
        <span className="badge-verified font-bold">SIH 2026 Innovation</span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6">
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-4">Competitor Feature Matrix</h3>
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-800">
              <th className="p-3">KEY FEATURE / CAPABILITY</th>
              <th className="p-3 bg-sky-100 text-sky-950 font-black">SWASTHSETU</th>
              <th className="p-3">DRIECASE</th>
              <th className="p-3">EKA CARE</th>
              <th className="p-3">ABDM PHR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800">
            {competitors.map((c, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="p-3 font-bold text-slate-900">{c.feature}</td>
                <td className="p-3 bg-sky-50/50 font-black text-emerald-700">
                  {c.swasthsetu ? <CheckCircle className="w-5 h-5 text-emerald-600 inline" /> : <XCircle className="w-5 h-5 text-slate-300 inline" />}
                </td>
                <td className="p-3">{c.dripcase ? <CheckCircle className="w-5 h-5 text-emerald-600 inline" /> : <XCircle className="w-5 h-5 text-slate-300 inline" />}</td>
                <td className="p-3">{c.ekacare ? <CheckCircle className="w-5 h-5 text-emerald-600 inline" /> : <XCircle className="w-5 h-5 text-slate-300 inline" />}</td>
                <td className="p-3">{c.abdm ? <CheckCircle className="w-5 h-5 text-emerald-600 inline" /> : <XCircle className="w-5 h-5 text-slate-300 inline" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
