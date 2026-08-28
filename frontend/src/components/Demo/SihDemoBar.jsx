import React from 'react';
import { Play, Pause, RotateCcw, ChevronRight, Sparkles, Award } from 'lucide-react';

export default function SihDemoBar({ activeScene, setActiveScene, isAutoPlay, setIsAutoPlay, onResetDemo }) {
  const scenes = [
    { id: 1, title: "1. Patient Arrival & Home Screen" },
    { id: 2, title: "2. Native Language Selection" },
    { id: 3, title: "3. Informed Consent Cards" },
    { id: 4, title: "4. Voice-First Problem Input" },
    { id: 5, title: "5. One-Question Adaptive Follow-up" },
    { id: 6, title: "6. Medical Document OCR Scanner" },
    { id: 7, title: "7. History Review & OPD Receipt" },
    { id: 8, title: "8. WhatsApp Dispatcher Preview" },
    { id: 9, title: "9. Doctor 5-Second Summary View" },
    { id: 10, title: "10. Medication Conflict Resolution" },
    { id: 11, title: "11. Doctor Verification & HIS Export" },
    { id: 12, title: "12. Hospital Operations Analytics" },
    { id: 13, title: "13. Competitor Research Validation" }
  ];

  return (
    <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sticky top-0 z-50 shadow-md">
      <div className="flex items-center gap-2">
        <span className="bg-sky-500 text-slate-950 font-black px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> SIH DEMO MODE
        </span>
        <span className="font-extrabold text-slate-200">SwasthSetu Presentation Controller</span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1">
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            isAutoPlay ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-white'
          }`}
        >
          {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isAutoPlay ? "Pause Demo" : "Auto Play"}</span>
        </button>

        <select
          value={activeScene}
          onChange={(e) => setActiveScene(Number(e.target.value))}
          className="bg-slate-800 border border-slate-700 text-slate-200 font-bold px-3 py-1.5 rounded-xl text-xs focus:outline-none cursor-pointer"
        >
          {scenes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>

        <button
          onClick={onResetDemo}
          className="bg-rose-900/80 hover:bg-rose-800 text-rose-200 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all cursor-pointer border border-rose-700"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Demo
        </button>
      </div>
    </div>
  );
}
