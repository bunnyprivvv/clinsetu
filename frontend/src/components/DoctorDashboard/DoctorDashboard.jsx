import React, { useState } from 'react';
import { Stethoscope, AlertTriangle, FileText, CheckCircle2, ShieldCheck, Clock, ExternalLink, Edit3, Send, ChevronRight, Eye, Check, X, Copy, Filter, ZoomIn, FileSearch, Sparkles, User, MessageSquare, AlertCircle, RefreshCw } from 'lucide-react';

export default function DoctorDashboard({ activeScene }) {
  const [selectedPatientId, setSelectedPatientId] = useState('pat-101');
  const [selectedFact, setSelectedFact] = useState(null);
  const [viewDocModal, setViewDocModal] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState("Patient interviewed in person. Confirmed Metformin 500mg BD post-consultation adjustment due to mild GI distress.");
  const [isVerified, setIsVerified] = useState(activeScene >= 11);
  const [showFhirPreview, setShowFhirPreview] = useState(false);
  const [copiedFhir, setCopiedFhir] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState('ALL');
  
  // Conflict state
  const [metforminDosage, setMetforminDosage] = useState("500 mg BD (Confirmed verbally by patient)");
  const [showConflictResolver, setShowConflictResolver] = useState(false);

  // Verification Mode State
  const [verifiedEntities, setVerifiedEntities] = useState({
    1: true,
    2: true,
    3: false, // conflict item
    4: true,
    5: true
  });

  const patientList = [
    { id: "pat-101", token: "A-42", name: "Rameshchandra Patil", age: 65, gender: "Male", abha_id: "91-8823-1049-2094", status: "Completed Intake", redFlags: 1 },
    { id: "pat-102", token: "A-43", name: "Sunita Sharma", age: 48, gender: "Female", abha_id: "91-7712-4091-1182", status: "In Progress", redFlags: 0 },
    { id: "pat-103", token: "A-44", name: "Anil Kumar Patel", age: 72, gender: "Male", abha_id: "91-6640-9921-3012", status: "Waiting", redFlags: 0 }
  ];

  const currentPatient = patientList.find(p => p.id === selectedPatientId) || patientList[0];

  const clinicalFacts = [
    {
      id: 1,
      category: "Chief Complaint",
      title: "Chest Discomfort × 3 weeks",
      detail: "Gradual onset over ~21 days, intermittent tightness during exertion",
      source: "Patient Voice (Marathi Multimodal STT)",
      snippet: "मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे (Marathi Speech 00:04)",
      confidence: "95%"
    },
    {
      id: 2,
      category: "Past History",
      title: "Type 2 Diabetes Mellitus",
      detail: "Diagnosed ~2021. Confirmed in Discharge Summary",
      source: "Discharge Summary (Sahyadri Hospital 14/06/2025)",
      snippet: "Diagnosis: Type 2 Diabetes Mellitus, Essential Hypertension",
      confidence: "96%"
    },
    {
      id: 3,
      category: "Medication Conflict",
      title: "Metformin Dosage Discrepancy",
      detail: `Current state: ${metforminDosage}`,
      source: "MULTIMODAL CONFLICT DETECTOR",
      snippet: "Patient verbal statement: 500mg BD | Discharge Summary doc-01: 850mg BD",
      confidence: "88%",
      isConflict: true
    },
    {
      id: 4,
      category: "Medication",
      title: "Amlodipine 5 mg OD",
      detail: "Prescribed for Essential Hypertension",
      source: "Scanned OPD Prescription (10/01/2025)",
      snippet: "Rx: Tab Amlodipine 5mg OD for Essential Hypertension",
      confidence: "94%"
    },
    {
      id: 5,
      category: "Investigation",
      title: "HbA1c Glycated Hemoglobin: 8.2%",
      detail: "Elevated Glycemic Control (Ref <5.7%)",
      source: "Metropolis Pathology Report (14/06/2025)",
      snippet: "Glycated Hemoglobin (HbA1c): 8.2% (Ref <5.7%)",
      confidence: "99%"
    }
  ];

  const scannedDocuments = [
    { id: 'doc-01', title: 'Discharge Summary', hospital: 'Sahyadri Hospital', date: '14/06/2025', text: 'SAHYADRI HOSPITAL DISCHARGE SUMMARY\nPatient: Rameshchandra Patil (65M)\nDiagnosis: Type 2 Diabetes Mellitus, Essential Hypertension\nRx: Tab Metformin 850mg BD post meals, Tab Amlodipine 5mg OD\nHbA1c: 8.2% (14/06/2025)' },
    { id: 'doc-02', title: 'Handwritten OPD Prescription', hospital: 'Dr. Patil OPD', date: '10/01/2025', text: 'Rx:\n1. Metformin 500mg BD (Handwritten - OCR low confidence 84%)\n2. Amlodipine 5mg OD\nAdvice: ECG & Cardiac evaluation.' },
    { id: 'doc-03', title: 'Laboratory Pathology Report', hospital: 'Metropolis Healthcare', date: '14/06/2025', text: 'METROPOLIS HEALTHCARE LAB REPORT\nTest: HbA1c Glycated Hemoglobin\nResult: 8.2%\nReference Range: < 5.7% Normal, > 6.5% Diabetic\nDate: 14/06/2025' },
  ];

  const toggleVerify = (id) => {
    setVerifiedEntities((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleVerifyAndSend = () => {
    setIsVerified(true);
    setShowFhirPreview(true);
  };

  const handleCopyFhir = () => {
    setCopiedFhir(true);
    setTimeout(() => setCopiedFhir(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6 font-sans">
      
      {/* Patient Selector Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase text-slate-400 tracking-wider">Queue:</span>
          {patientList.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPatientId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                selectedPatientId === p.id
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="font-extrabold">{p.token}</span>
              <span>{p.name}</span>
              {p.redFlags > 0 && <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 rounded-full">{p.redFlags} Alert</span>}
            </button>
          ))}
        </div>
      </div>

      {/* 5-SECOND DOCTOR VIEW: PATIENT IDENTITY BANNER */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg">
            {currentPatient.name[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900">{currentPatient.name}</h2>
              <span className="text-xs bg-slate-100 font-extrabold px-2.5 py-0.5 rounded-full text-slate-700">{currentPatient.age}Y / {currentPatient.gender}</span>
              <span className="badge-verified font-bold">ABHA Linked</span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              ABHA ID: <span className="font-mono text-slate-800 font-bold">{currentPatient.abha_id}</span> • OPD Token <span className="font-extrabold text-sky-700">{currentPatient.token}</span> (Cardiology OPD - Room #4)
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => alert("Prompting patient for additional information...")}
            className="px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-slate-600" /> Ask Patient
          </button>

          <button
            onClick={handleVerifyAndSend}
            disabled={isVerified}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer ${
              isVerified
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-300'
                : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/20'
            }`}
          >
            <Send className="w-4 h-4" /> Share Verified Record to HIS / ABDM
          </button>
        </div>
      </div>

      {/* 02 NEEDS VERIFICATION ALERT BOX */}
      <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-3xl space-y-2 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-950 font-black text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            Needs Verification (1 Item Found)
          </div>
          <button
            onClick={() => setShowConflictResolver(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-sm cursor-pointer"
          >
            Resolve Conflict
          </button>
        </div>
        <p className="text-xs text-amber-950 leading-relaxed font-medium">
          <strong>Medication Dosage Discrepancy:</strong> Patient reported Metformin 500mg BD verbally, but Discharge Summary (14/06/2025) lists Metformin 850mg BD.
        </p>
      </div>

      {/* 5-SECOND DOCTOR SUMMARY HIERARCHY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Structured History & Evidence */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 01 CURRENT CONCERN CARD */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-600" /> 01 Current Concern & HPI Summary
              </h3>
              <span className="badge-info text-[10px] uppercase font-bold">5-Sec View</span>
            </div>
            <div className="space-y-2 text-xs text-slate-700 leading-relaxed font-medium">
              <p>
                <strong className="text-slate-900 font-extrabold text-sm block">Chief Complaint:</strong> Chest Discomfort × 3 weeks duration (Gradual onset, intermittent tightness during exertion).
              </p>
              <p>
                <strong className="text-slate-900 font-extrabold">HPI Summary:</strong> 65-year-old male with known Type 2 Diabetes Mellitus (2021) and Essential Hypertension presents with progressive chest discomfort over 21 days. Patient verbally reported daily oral hypoglycemic & antihypertensive adherence, corroborated by paper document scanner.
              </p>
            </div>
          </div>

          {/* 02-05 EVIDENCE-LINKED CLINICAL FACTS MATRIX */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600" /> Clinical History & Verification Matrix
              </h3>
              <span className="text-xs text-slate-500 font-medium">Click fact to view original source document</span>
            </div>

            <div className="space-y-2.5">
              {clinicalFacts.map((fact) => {
                const isConfirmed = verifiedEntities[fact.id];
                return (
                  <div
                    key={fact.id}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      fact.isConflict
                        ? 'border-amber-300 bg-amber-50/60'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="space-y-1 cursor-pointer" onClick={() => setSelectedFact(fact)}>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs text-slate-900">{fact.title}</span>
                        <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-full text-slate-700 font-bold">{fact.category}</span>
                        {fact.isConflict && <span className="badge-critical text-[10px]">Conflict</span>}
                      </div>
                      <p className="text-xs text-slate-600 font-medium">{fact.detail}</p>
                      <div className="text-[10px] text-sky-700 font-bold flex items-center gap-1">
                        Source: {fact.source} • Confidence: {fact.confidence}
                      </div>
                    </div>

                    {/* Doctor Verification Control */}
                    <div className="flex items-center gap-1.5 ml-4">
                      <button
                        onClick={() => toggleVerify(fact.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                          isConfirmed ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" /> {isConfirmed ? "Verified" : "Verify"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 06 CHRONOLOGICAL TIMELINE */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-600" /> Interactive Reconstructed Medical Timeline
              </h3>
              
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[10px] font-bold">
                {['ALL', 'MEDS', 'LABS', 'HOSPITAL'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setTimelineFilter(f)}
                    className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                      timelineFilter === f ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="relative border-l-2 border-slate-200 ml-3 space-y-4 pl-5 text-xs">
              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white"></div>
                <span className="font-bold text-slate-700">2021 (Approximate Date)</span>
                <p className="text-slate-900 font-bold">Diagnosed with Type 2 Diabetes Mellitus</p>
                <p className="text-slate-500">Source: Patient Verbal Statement</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-sky-600 border-2 border-white"></div>
                <span className="font-bold text-sky-700">10 Jan 2025</span>
                <p className="text-slate-900 font-bold">OPD Visit: Started Amlodipine 5mg OD for Essential Hypertension</p>
                <p className="text-slate-500">Source: Scanned OPD Prescription (Dr. Patil OPD)</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-sky-600 border-2 border-white"></div>
                <span className="font-bold text-sky-700">14 Jun 2025</span>
                <p className="text-slate-900 font-bold">Hospitalization & Lab: Metformin 850mg BD, HbA1c 8.2%</p>
                <p className="text-slate-500">Source: Sahyadri Discharge Summary & Metropolis Pathology</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white"></div>
                <span className="font-bold text-amber-900">Today (OPD Intake)</span>
                <p className="text-slate-900 font-bold">Current Complaint: Chest Discomfort (3 weeks)</p>
                <p className="text-slate-500">Source: Multimodal Voice Acquisition</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Doctor Notes & Documents */}
        <div className="space-y-6">
          
          {/* Physician Sign-Off Notes */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-sky-600" /> Physician Verification Notes
            </h3>
            <textarea
              rows={4}
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              className="w-full text-xs p-3.5 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-none font-sans font-medium"
              placeholder="Add physician comments or dosage modifications..."
            ></textarea>
            <div className="text-[11px] text-slate-500 font-medium leading-relaxed">
              HUMAN-IN-THE-LOOP SAFETY: AI-generated documentation requires doctor sign-off before HIS export.
            </div>
          </div>

          {/* 07 SCANNED DOCUMENTS & SPLIT-SCREEN OCR READER */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-sky-600" /> Attached Medical Reports ({scannedDocuments.length})
            </h3>
            
            <div className="space-y-2">
              {scannedDocuments.map((doc) => (
                <div key={doc.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between text-xs hover:bg-slate-100 transition-colors">
                  <div>
                    <span className="font-bold text-slate-900">{doc.title}</span>
                    <p className="text-[10px] text-slate-500 font-medium">{doc.hospital} • {doc.date}</p>
                  </div>
                  <button
                    onClick={() => setViewDocModal(doc)}
                    className="bg-white border border-sky-600 text-sky-700 font-bold px-3 py-1.5 rounded-xl hover:bg-sky-50 shadow-sm text-[11px] flex items-center gap-1 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" /> View OCR
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Split-Screen Document OCR Reader Modal */}
      {viewDocModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-3xl w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-slate-900 text-base">{viewDocModal.title}</h3>
                <p className="text-xs text-slate-500">{viewDocModal.hospital} • Date: {viewDocModal.date}</p>
              </div>
              <button onClick={() => setViewDocModal(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl flex flex-col items-center justify-center text-slate-400 border border-slate-800 text-xs">
                <FileText className="w-12 h-12 text-sky-400 mb-2" />
                <span className="font-bold text-white">Original Document Image</span>
                <span className="text-[10px] text-slate-500">Bounding boxes active</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase">Extracted Structured Text (OCR):</div>
                <pre className="bg-slate-950 text-sky-300 p-4 rounded-2xl text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-800 h-48 overflow-y-auto">
{viewDocModal.text}
                </pre>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setViewDocModal(null)} className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Fact Source Tracing Modal */}
      {selectedFact && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">Source Evidence Traceability</h3>
              <button onClick={() => setSelectedFact(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-2.5 text-xs text-slate-700 font-medium">
              <div><strong className="text-slate-900">Fact Title:</strong> {selectedFact.title}</div>
              <div><strong className="text-slate-900">Category:</strong> {selectedFact.category}</div>
              <div><strong className="text-slate-900">Extracted Detail:</strong> {selectedFact.detail}</div>
              <div className="bg-slate-100 p-3.5 rounded-2xl border border-slate-200">
                <strong className="text-sky-700 font-bold block mb-1">Source Snippet:</strong>
                <span className="italic text-slate-900 font-bold">"{selectedFact.snippet}"</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedFact(null)} className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Conflict Resolution Modal */}
      {showConflictResolver && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" /> Resolve Dosage Conflict
              </h3>
              <button onClick={() => setShowConflictResolver(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <p className="font-bold">Select which dosage record to confirm for the patient summary:</p>
              
              <button
                onClick={() => { setMetforminDosage("500 mg BD (Confirmed verbally by patient)"); setShowConflictResolver(false); }}
                className="w-full p-3 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl font-bold text-amber-950 text-left flex justify-between cursor-pointer"
              >
                <span>Accept Patient Statement: 500mg BD</span>
                <Check className="w-4 h-4 text-amber-700" />
              </button>

              <button
                onClick={() => { setMetforminDosage("850 mg BD (Confirmed from Discharge Summary)"); setShowConflictResolver(false); }}
                className="w-full p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-bold text-slate-900 text-left flex justify-between cursor-pointer"
              >
                <span>Accept Document Record: 850mg BD</span>
                <Check className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HIS / ABDM Export Modal Preview */}
      {showFhirPreview && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-950 text-sky-300 max-w-2xl w-full rounded-3xl p-6 space-y-4 shadow-2xl font-mono text-xs overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between text-white border-b border-slate-800 pb-3">
              <h3 className="font-bold font-sans text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-sky-400" /> Ready to Share with HIS & ABDM
              </h3>
              <button onClick={() => setShowFhirPreview(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 font-sans text-slate-300">
              <h4 className="font-bold text-xs text-white uppercase">What will be shared:</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">✓ Structured Clinical History</div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">✓ Scanned Document OCR Records</div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">✓ Verified Medication List</div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">✓ ABDM M3 Consent Handle</div>
              </div>
            </div>

            <div className="h-44 overflow-y-auto bg-slate-900 p-4 rounded-2xl border border-slate-800 text-[11px] leading-relaxed">
{`{
  "resourceType": "Bundle",
  "id": "bundle-enc-501",
  "type": "collection",
  "entry": [
    { "resource": { "resourceType": "Patient", "id": "pat-101", "name": "Rameshchandra Patil" } },
    { "resource": { "resourceType": "Condition", "code": { "text": "Type 2 Diabetes Mellitus" } } },
    { "resource": { "resourceType": "MedicationStatement", "medicationCodeableConcept": { "text": "Metformin ${metforminDosage}" } } }
  ],
  "swasthsetu_verification": "DOCTOR_VERIFIED_DR_VIKRAM_KULKARNI",
  "abdm_consent_id": "abdm-consent-20260828"
}`}
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px] font-sans">
              <span>Status: Pushed to Hospital Information System (HIS)</span>
              <button onClick={() => setShowFhirPreview(false)} className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold px-5 py-2 rounded-xl cursor-pointer">
                Confirm & Share Now
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
