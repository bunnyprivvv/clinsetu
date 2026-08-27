import React from 'react';
import { Play, RotateCcw, ShieldCheck, FileText, Activity, AlertTriangle, CheckCircle2, UserCheck } from 'lucide-react';

export default function SihDemoBar({ activeScene, setActiveScene, onReset, currentRole, setRole }) {
  const scenes = [
    { id: 1, title: "Scene 1: OPD Arrival", role: "patient", desc: "Elderly patient arrives with physical paper records" },
    { id: 2, title: "Scene 2: Language Select", role: "patient", desc: "Selects Marathi / Hindi regional prompt" },
    { id: 3, title: "Scene 3: Voice History", role: "patient", desc: "Patient speaks naturally about chest discomfort & meds" },
    { id: 4, title: "Scene 4: Adaptive Qs", role: "patient", desc: "AI identifies missing medication dosage & asks follow-up" },
    { id: 5, title: "Scene 5: Doc Scanner", role: "patient", desc: "Scans 3 physical documents (Discharge, Rx, Lab)" },
    { id: 6, title: "Scene 6: OCR Extraction", role: "patient", desc: "OCR classifies & extracts medical entities + dates" },
    { id: 7, title: "Scene 7: Clinical Timeline", role: "patient", desc: "Unified chronological timeline (2019-2026) reconstructed" },
    { id: 8, title: "Scene 8: Conflict Alert", role: "doctor", desc: "Detects Metformin 500mg (voice) vs 850mg (document)" },
    { id: 9, title: "Scene 9: Doctor Dashboard", role: "doctor", desc: "Physician reviews evidence-linked summary & timeline" },
    { id: 10, title: "Scene 10: Clinician Edit", role: "doctor", desc: "Doctor verifies & adjusts dosage based on patient interview" },
    { id: 11, title: "Scene 11: Verify & Send", role: "doctor", desc: "Doctor clicks 'Verify & Send' human-in-the-loop gate" },
    { id: 12, title: "Scene 12: HIS FHIR Export", role: "doctor", desc: "Mock FHIR REST bundle generated & sent to hospital system" },
    { id: 13, title: "Scene 13: ABDM Consent", role: "doctor", desc: "Consent-based ABHA health record transaction complete" },
  ];

  const handleSceneClick = (scene) => {
    setActiveScene(scene.id);
    setRole(scene.role);
  };

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 px-4 py-2 text-sm shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-teal-500 text-slate-950 font-black px-2.5 py-1 rounded text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-sm">
            <Play className="w-3.5 h-3.5 fill-current" /> 3-MIN SIH DEMO MODE
          </span>
          <span className="text-slate-300 font-semibold hidden lg:inline">
            ClinSetu Storyline (Scene {activeScene} of 13)
          </span>
        </div>

        {/* Scene Stepper Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-2xl py-1 no-scrollbar">
          {scenes.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSceneClick(s)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                activeScene === s.id
                  ? 'bg-teal-500 text-slate-950 shadow-md ring-2 ring-teal-300 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
              title={s.desc}
            >
              {s.id}. {s.title.split(':')[1]}
            </button>
          ))}
        </div>

        {/* Reset Demo Data Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="bg-rose-900/60 hover:bg-rose-800 text-rose-200 border border-rose-700/50 px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
}
