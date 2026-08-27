import React, { useState } from 'react';
import { Stethoscope, AlertTriangle, FileText, CheckCircle2, ShieldCheck, Clock, ExternalLink, Edit3, Send, ChevronRight, Eye, Check, X, Copy, Filter, ZoomIn, FileSearch, Sparkles, User, MessageSquare } from 'lucide-react';

export default function DoctorDashboard({ activeScene }) {
  const [selectedPatientId, setSelectedPatientId] = useState('pat-101');
  const [selectedFact, setSelectedFact] = useState(null);
  const [viewDocModal, setViewDocModal] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState("Patient interviewed in person. Confirmed Metformin 850mg dosage post-discharge. Adjusted to 500mg due to mild GI intolerance.");
  const [isVerified, setIsVerified] = useState(activeScene >= 11);
  const [showFhirPreview, setShowFhirPreview] = useState(false);
  const [copiedFhir, setCopiedFhir] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState('ALL');
  
  // Conflict state
  const [metforminDosage, setMetforminDosage] = useState("500 mg BD (Adjusted post-consult)");
  const [showConflictResolver, setShowConflictResolver] = useState(false);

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
      title: "Chest Discomfort",
      detail: "Gradual onset over ~3 weeks, intermittent tightness",
      source: "Patient Voice (Marathi Multimodal STT)",
      snippet: "मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे (Marathi Audio 00:04)",
      confidence: "95%",
      status: "unverified"
    },
    {
      id: 2,
      category: "Condition",
      title: "Type 2 Diabetes Mellitus",
      detail: "Reported by patient & documented in records",
      source: "Discharge Summary (Sahyadri Hospital)",
      snippet: "Diagnosis: Type 2 Diabetes Mellitus - 14/06/2025",
      confidence: "96%",
      status: "verified"
    },
    {
      id: 3,
      category: "Medication Conflict",
      title: "Metformin Dosage Discrepancy",
      detail: `Current state: ${metforminDosage} (Patient verbal: 500mg vs Doc: 850mg)`,
      source: "MULTIMODAL CONFLICT DETECTOR",
      snippet: "Patient verbal statement: 500mg | Discharge Summary doc-01: 850mg BD",
      confidence: "88%",
      status: "conflict",
      conflict_msg: "CRITICAL: Patient reported 500mg verbally, but Discharge Summary lists 850mg."
    },
    {
      id: 4,
      category: "Medication",
      title: "Amlodipine",
      detail: "5 mg OD for Hypertension",
      source: "Scanned Prescription (10/01/2025)",
      snippet: "Rx: Tab Amlodipine 5mg OD for Essential Hypertension",
      confidence: "94%",
      status: "verified"
    },
    {
      id: 5,
      category: "Investigation",
      title: "HbA1c Glycated Hemoglobin",
      detail: "8.2 % (Elevated Glycemic Control)",
      source: "Metropolis Pathology Report (14/06/2025)",
      snippet: "Glycated Hemoglobin (HbA1c): 8.2% (Ref <5.7%)",
      confidence: "99%",
      status: "verified"
    }
  ];

  const scannedDocuments = [
    { id: 'doc-01', title: 'Discharge Summary', hospital: 'Sahyadri Hospital', date: '14/06/2025', text: 'SAHYADRI HOSPITAL DISCHARGE SUMMARY\nPatient: Rameshchandra Patil (65M)\nDiagnosis: Type 2 Diabetes Mellitus, Essential Hypertension\nRx: Tab Metformin 850mg BD post meals, Tab Amlodipine 5mg OD\nHbA1c: 8.2% (14/06/2025)' },
    { id: 'doc-02', title: 'Handwritten OPD Prescription', hospital: 'Dr. Patil OPD', date: '10/01/2025', text: 'Rx:\n1. Metformin 500mg BD (Handwritten - OCR low confidence 84%)\n2. Amlodipine 5mg OD\nAdvice: ECG & Cardiac evaluation.' },
    { id: 'doc-03', title: 'Laboratory Pathology Report', hospital: 'Metropolis Healthcare', date: '14/06/2025', text: 'METROPOLIS HEALTHCARE LAB REPORT\nTest: HbA1c Glycated Hemoglobin\nResult: 8.2%\nReference Range: < 5.7% Normal, > 6.5% Diabetic\nDate: 14/06/2025' },
  ];

  const handleVerifyAndSend = () => {
    setIsVerified(true);
    setShowFhirPreview(true);
  };

  const handleCopyFhir = () => {
    setCopiedFhir(true);
    setTimeout(() => setCopiedFhir(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* Patient Selector Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase text-slate-400 tracking-wider">All Patients:</span>
          {patientList.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPatientId(p.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                selectedPatientId === p.id
                  ? 'bg-[#22685d] text-white shadow-md'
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

      {/* Patient Demographics Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0f172a] text-white font-extrabold text-2xl flex items-center justify-center shadow-lg">
            {currentPatient.name[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{currentPatient.name}</h2>
              <span className="text-xs bg-slate-100 font-bold px-2.5 py-0.5 rounded-full text-slate-700">{currentPatient.age}Y / {currentPatient.gender}</span>
              <span className="badge-verified font-bold">ABHA Linked</span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              ABHA: <span className="font-mono text-slate-800 font-bold">{currentPatient.abha_id}</span> • Token <span className="font-extrabold text-[#22685d]">{currentPatient.token}</span> (Cardiology OPD)
            </p>
          </div>
        </div>

        {/* Doctor Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => alert("Prompting patient for additional information...")}
            className="px-4 py-2.5 rounded-2xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4 text-slate-600" /> Ask Patient
          </button>

          <button
            onClick={handleVerifyAndSend}
            disabled={isVerified}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md active:scale-95 ${
              isVerified
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-300'
                : 'bg-[#22685d] hover:bg-[#1c534b] text-white shadow-[#22685d]/20'
            }`}
          >
            <Send className="w-4 h-4" /> Confirm Summary & Send to HIS
          </button>
        </div>
      </div>

      {/* Red Flag Trigger Alert Banner */}
      <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-3xl space-y-2 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-950 font-extrabold text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            MediKiosk AI Red Flag Trigger — Medication Dosage Discrepancy
          </div>
          <button
            onClick={() => setShowConflictResolver(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-sm self-start md:self-auto"
          >
            Resolve Conflict
          </button>
        </div>
        <p className="text-xs text-amber-900 leading-relaxed">
          <strong>Discrepancy:</strong> Patient reported Metformin 500mg verbally during voice history, but scanned Discharge Summary (14/06/2025) lists Metformin 850mg BD.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Chief Complaint & HPI Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#22685d]" /> Chief Complaint & History of Present Illness (HPI)
              </h3>
              <span className="badge-info text-[10px] uppercase">Structured HPI</span>
            </div>
            <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">Chief Complaint:</strong> Chest Discomfort for approximately 3 weeks duration.
              </p>
              <p>
                <strong className="text-slate-900">HPI Summary:</strong> 65-year-old male presents with gradual onset chest discomfort over the past 21 days. Reports history of Type 2 Diabetes Mellitus and Hypertension. States taking daily oral hypoglycemic and antihypertensive medications. Patient was uncertain of exact tablet names verbally, supplemented by paper document scanner.
              </p>
            </div>
          </div>

          {/* Evidence-Linked Clinical Facts Matrix */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#22685d]" /> Evidence-Linked Clinical Facts
              </h3>
              <span className="text-xs text-slate-500 font-medium">Click fact to view original source evidence</span>
            </div>

            <div className="space-y-2.5">
              {clinicalFacts.map((fact) => (
                <div
                  key={fact.id}
                  onClick={() => setSelectedFact(fact)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between hover:shadow-sm ${
                    fact.status === 'conflict'
                      ? 'border-amber-300 bg-amber-50/60 hover:bg-amber-100/80'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-slate-900">{fact.title}</span>
                      <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-full text-slate-700 font-bold">{fact.category}</span>
                      {fact.status === 'conflict' && <span className="badge-critical text-[10px]">Conflict Flag</span>}
                    </div>
                    <p className="text-xs text-slate-600 font-medium">{fact.detail}</p>
                    <div className="text-[10px] text-[#22685d] font-bold flex items-center gap-1">
                      Source: {fact.source} • Confidence: {fact.confidence}
                    </div>
                  </div>
                  <Eye className="w-5 h-5 text-slate-400 hover:text-[#22685d] transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Reconstructed Chronological Timeline */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#22685d]" /> Reconstructed Temporal Timeline (2019 - 2026)
              </h3>
              
              {/* Filter Buttons */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[10px] font-bold">
                {['ALL', 'MEDS', 'LABS', 'HOSPITAL'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setTimelineFilter(f)}
                    className={`px-2 py-0.5 rounded-lg transition-all ${
                      timelineFilter === f ? 'bg-[#22685d] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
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
                <p className="text-slate-500">Source: Patient Verbal History</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-[#22685d] border-2 border-white"></div>
                <span className="font-bold text-[#22685d]">10 Jan 2025</span>
                <p className="text-slate-900 font-bold">OPD Visit: Started Amlodipine 5mg OD for Hypertension</p>
                <p className="text-slate-500">Source: Scanned OPD Prescription</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-[#22685d] border-2 border-white"></div>
                <span className="font-bold text-[#22685d]">14 Jun 2025</span>
                <p className="text-slate-900 font-bold">Hospitalization Discharge: Metformin 850mg BD, HbA1c 8.2%</p>
                <p className="text-slate-500">Source: Sahyadri Discharge Summary & Metropolis Lab</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[27px] top-0 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white"></div>
                <span className="font-bold text-amber-900">Today (OPD Pre-Consultation)</span>
                <p className="text-slate-900 font-bold">Current Complaint: Chest Discomfort (~3 weeks)</p>
                <p className="text-slate-500">Source: Multimodal Voice Acquisition</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* Clinician Verification Notes Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-[#22685d]" /> Physician Verification Notes
            </h3>
            <textarea
              rows={4}
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              className="w-full text-xs p-3.5 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-[#22685d] focus:outline-none font-sans"
              placeholder="Add physician comments or dosage modifications..."
            ></textarea>
            <div className="text-[11px] text-slate-500 font-medium leading-relaxed">
              HUMAN-IN-THE-LOOP SAFETY: AI-generated documentation requires doctor sign-off before HIS export.
            </div>
          </div>

          {/* Scanned Physical Documents List */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-[#22685d]" /> Scanned Medical Records ({scannedDocuments.length})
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
                    className="bg-white border border-[#22685d] text-[#22685d] font-bold px-3 py-1.5 rounded-xl hover:bg-teal-50 shadow-sm text-[11px] flex items-center gap-1"
                  >
                    <ZoomIn className="w-3.5 h-3.5" /> View OCR
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Document OCR Detail Modal */}
      {viewDocModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-2xl w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-slate-900 text-base">{viewDocModal.title}</h3>
                <p className="text-xs text-slate-500">{viewDocModal.hospital} • Date: {viewDocModal.date}</p>
              </div>
              <button onClick={() => setViewDocModal(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase">Extracted Document Text (OCR Layout & Bounding Box Extracted):</div>
              <pre className="bg-slate-950 text-teal-400 p-4 rounded-2xl text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-800">
{viewDocModal.text}
              </pre>
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setViewDocModal(null)} className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Fact Source Tracing Modal */}
      {selectedFact && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">Source Evidence Traceability</h3>
              <button onClick={() => setSelectedFact(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-2.5 text-xs text-slate-700">
              <div><strong className="text-slate-900">Fact Title:</strong> {selectedFact.title}</div>
              <div><strong className="text-slate-900">Category:</strong> {selectedFact.category}</div>
              <div><strong className="text-slate-900">Extracted Detail:</strong> {selectedFact.detail}</div>
              <div className="bg-slate-100 p-3.5 rounded-2xl border border-slate-200">
                <strong className="text-[#22685d] font-bold block mb-1">Source Snippet:</strong>
                <span className="italic text-slate-900 font-semibold">"{selectedFact.snippet}"</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedFact(null)} className="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Conflict Resolution Modal */}
      {showConflictResolver && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" /> Resolve Dosage Conflict
              </h3>
              <button onClick={() => setShowConflictResolver(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <p>Select which dosage record to confirm for the patient summary:</p>
              
              <button
                onClick={() => { setMetforminDosage("500 mg BD (Confirmed from Patient Verbal)"); setShowConflictResolver(false); }}
                className="w-full p-3 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl font-bold text-amber-950 text-left flex justify-between"
              >
                <span>Accept Patient Statement: 500mg BD</span>
                <Check className="w-4 h-4 text-amber-700" />
              </button>

              <button
                onClick={() => { setMetforminDosage("850 mg BD (Confirmed from Discharge Summary)"); setShowConflictResolver(false); }}
                className="w-full p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-bold text-slate-900 text-left flex justify-between"
              >
                <span>Accept Document Record: 850mg BD</span>
                <Check className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FHIR REST Payload Modal Preview */}
      {showFhirPreview && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-950 text-emerald-400 max-w-2xl w-full rounded-3xl p-6 space-y-4 shadow-2xl font-mono text-xs overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between text-white border-b border-slate-800 pb-3">
              <h3 className="font-bold font-sans text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Exported FHIR R4 REST Bundle & ABDM Consent
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={handleCopyFhir} className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-sans text-xs px-3 py-1.5 rounded-lg flex items-center gap-1">
                  <Copy className="w-3.5 h-3.5" /> {copiedFhir ? "Copied!" : "Copy JSON"}
                </button>
                <button onClick={() => setShowFhirPreview(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="h-64 overflow-y-auto bg-slate-900 p-4 rounded-2xl border border-slate-800 text-[11px] leading-relaxed">
{`{
  "resourceType": "Bundle",
  "id": "bundle-enc-501",
  "type": "collection",
  "entry": [
    {
      "resource": {
        "resourceType": "Patient",
        "id": "pat-101",
        "identifier": [{"system": "https://abdm.gov.in/abha", "value": "91-8823-1049-2094"}],
        "name": [{"text": "Rameshchandra Patil"}],
        "gender": "male"
      }
    },
    {
      "resource": {
        "resourceType": "Condition",
        "code": {"text": "Type 2 Diabetes Mellitus"},
        "clinicalStatus": "confirmed"
      }
    },
    {
      "resource": {
        "resourceType": "MedicationStatement",
        "medicationCodeableConcept": {"text": "Metformin ${metforminDosage}"}
      }
    }
  ],
  "clinsetu_verification": "VERIFIED_BY_DR_VIKRAM_KULKARNI",
  "abdm_consent_id": "abdm-consent-20260827"
}`}
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px] font-sans">
              <span>Status: Pushed to Hospital Information System (HIS)</span>
              <button onClick={() => setShowFhirPreview(false)} className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-2 rounded-xl">
                Done / Return to OPD
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
