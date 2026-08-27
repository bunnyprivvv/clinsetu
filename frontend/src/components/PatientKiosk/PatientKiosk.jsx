import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Camera, CheckCircle, Volume2, Shield, ArrowRight, RefreshCw, AlertCircle, FileText, Globe, UserCheck, HelpCircle } from 'lucide-react';

export default function PatientKiosk({ activeScene }) {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('mr');
  const [consentGranted, setConsentGranted] = useState(false);
  const [interactionMode, setInteractionMode] = useState('voice_touch');
  
  // Voice Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState("मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे. मी साखरेची ५०० मिग्रॅ गोळी घेतो.");
  const [sttProcessed, setSttProcessed] = useState(false);

  // Document Scan state
  const [scannedDocs, setScannedDocs] = useState([
    { id: 'doc-01', type: 'Discharge Summary', file: 'sahya_discharge_2025.png', date: '14/06/2025', entities: 'Metformin 850mg BD, Amlodipine 5mg' },
    { id: 'doc-02', type: 'Prescription', file: 'opd_prescription_handwritten.png', date: '10/01/2025', entities: 'Metformin 500mg (Handwritten flag)' },
    { id: 'doc-03', type: 'Laboratory Report', file: 'blood_report_metropolis.png', date: '14/06/2025', entities: 'HbA1c: 8.2%' }
  ]);
  const [isScanning, setIsScanning] = useState(false);

  // Sync with SIH Demo Stepper
  useEffect(() => {
    if (activeScene === 1) setStep(1);
    if (activeScene === 2) setStep(2);
    if (activeScene === 3) setStep(4); // Voice mode
    if (activeScene === 4) setStep(5); // Adaptive questions
    if (activeScene === 5) setStep(6); // Document scanner
    if (activeScene === 6) setStep(6);
    if (activeScene === 7) setStep(7); // Review timeline
  }, [activeScene]);

  const languages = [
    { id: 'hi', label: 'हिंदी (Hindi)', status: 'production' },
    { id: 'mr', label: 'मराठी (Marathi)', status: 'production' },
    { id: 'gu', label: 'ગુજરાતી (Gujarati)', status: 'production' },
    { id: 'ta', label: 'தமிழ் (Tamil)', status: 'prototype_eval' },
    { id: 'te', label: 'తెలుగు (Telugu)', status: 'prototype_eval' },
    { id: 'kn', label: 'ಕನ್ನಡ (Kannada)', status: 'prototype_eval' },
    { id: 'ml', label: 'മലയാളം (Malayalam)', status: 'prototype_eval' },
    { id: 'or', label: 'ଓଡ଼ିଆ (Odia)', status: 'prototype_eval' },
    { id: 'bn', label: 'বাংলা (Bengali)', status: 'prototype_eval' },
    { id: 'en', label: 'English', status: 'production' },
  ];

  const playAudioGuidance = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartVoice = () => {
    setIsRecording(true);
    playAudioGuidance("कृपया आपली अडचण स्पष्ट बोला.");
    setTimeout(() => {
      setIsRecording(false);
      setSttProcessed(true);
    }, 3000);
  };

  const handleAddScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScannedDocs([
        ...scannedDocs,
        { id: `doc-0${scannedDocs.length+1}`, type: 'Imaging Report', file: 'chest_xray_report.png', date: '20/01/2026', entities: 'Normal Cardiac Shadow' }
      ]);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* Kiosk Progress Header */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-xl font-bold shadow-md shadow-teal-600/20">
            {step}
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {step === 1 && "Welcome / स्वागत / Welcome to OPD"}
              {step === 2 && "Language & Accessibility Select"}
              {step === 3 && "Patient Consent & Data Safety"}
              {step === 4 && "Natural Voice History Capture"}
              {step === 5 && "Guided Clinical Clarifications"}
              {step === 6 && "Physical Document Intelligence & Camera Scanner"}
              {step === 7 && "Pre-Consultation Summary Review"}
            </h2>
            <p className="text-xs text-slate-500 font-medium">Step {step} of 7 • OPD Token #A-42 (Patient: Rameshchandra Patil, 65M)</p>
          </div>
        </div>

        {/* Audio Prompt Guidance Button */}
        <button
          onClick={() => playAudioGuidance("कृपया पडद्यावरील बटण दाबा.")}
          className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-amber-300 transition-all"
        >
          <Volume2 className="w-4 h-4 text-amber-700" /> Audio Instruction / आवाज ऐका
        </button>
      </div>

      {/* STEP 1: WELCOME */}
      {step === 1 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-8 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl font-extrabold text-slate-900">ClinSetu OPD Kiosk</h3>
            <p className="text-base text-slate-600 max-w-lg mx-auto">
              Tell us your health story before you enter the doctor's room using your voice, touchscreen, or paper documents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto">
            <button
              onClick={() => { setStep(2); playAudioGuidance("भाषा निवडा"); }}
              className="kiosk-btn kiosk-btn-primary"
            >
              <UserCheck className="w-8 h-8" /> Start New Visit / नवीन भेट
            </button>
            <button
              onClick={() => setStep(2)}
              className="kiosk-btn kiosk-btn-secondary"
            >
              <RefreshCw className="w-7 h-7 text-slate-600" /> ABHA Link / Continue Visit
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-500 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-teal-600" /> ABHA & ABDM Ecosystem Linked • HIPAA / DISHA Encryption Safe
          </div>
        </div>
      )}

      {/* STEP 2: LANGUAGE SELECT */}
      {step === 2 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">Select Your Language / भाषा निवडा</h3>
            <p className="text-sm text-slate-600">Choose the language you feel most comfortable speaking.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setLanguage(l.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  language === l.id
                    ? 'border-teal-600 bg-teal-50/80 text-teal-950 font-bold shadow-md'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                }`}
              >
                <div className="font-bold text-lg">{l.label}</div>
                <div className="text-[10px] mt-1 font-semibold uppercase">
                  {l.status === 'production' ? (
                    <span className="text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Production Ready</span>
                  ) : (
                    <span className="text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">Prototype / Model Eval</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setStep(3)}
              className="kiosk-btn kiosk-btn-primary"
            >
              Continue / पुढे चला <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CONSENT */}
      {step === 3 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6">
          <div className="flex items-center gap-3 text-teal-700">
            <Shield className="w-8 h-8" />
            <h3 className="text-2xl font-bold text-slate-900">Patient Consent / रुग्ण संमती पत्र</h3>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-slate-700 text-sm space-y-3 leading-relaxed">
            <p className="font-semibold text-slate-900">
              Why we record your medical history:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Your spoken history and scanned paper documents are converted into a summary for your doctor.</li>
              <li>Only authorized hospital clinicians and nurses can view this data.</li>
              <li>Your data is encrypted and linked with your ABHA ID (91-8823-1049-2094).</li>
              <li>You can request deletion or review your consent at any time.</li>
            </ul>
          </div>

          <label className="flex items-start gap-4 p-4 rounded-2xl border-2 border-slate-300 bg-slate-50/50 cursor-pointer hover:border-teal-500 transition-all">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(e) => setConsentGranted(e.target.checked)}
              className="w-6 h-6 mt-1 text-teal-600 rounded focus:ring-teal-500"
            />
            <span className="text-base font-bold text-slate-800">
              I understand and consent to recording my medical history and scanning my paper records for clinician review. / मी सहमत आहे.
            </span>
          </label>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(2)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button
              disabled={!consentGranted}
              onClick={() => setStep(4)}
              className={`kiosk-btn ${consentGranted ? 'kiosk-btn-primary' : 'bg-slate-300 text-slate-500 border-slate-300 cursor-not-allowed'}`}
            >
              Continue to Voice History <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: VOICE HISTORY MODE */}
      {step === 4 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-8 text-center">
          <div className="space-y-2">
            <span className="badge-info text-xs uppercase tracking-wider font-bold">Multimodal STT Mode</span>
            <h3 className="text-2xl font-bold text-slate-900">Describe Your Health Problem / तुमची समस्या सांगा</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Speak naturally in Marathi or Hindi. For example: "I have had chest discomfort for 3 weeks and take sugar medication."
            </p>
          </div>

          {/* Voice Waveform and Button */}
          <div className="py-6 flex flex-col items-center justify-center space-y-4">
            <button
              onClick={handleStartVoice}
              className={`w-32 h-32 rounded-full flex items-center justify-center shadow-xl transition-all transform active:scale-95 ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse ring-8 ring-rose-200'
                  : 'bg-teal-600 hover:bg-teal-700 text-white ring-8 ring-teal-100'
              }`}
            >
              {isRecording ? <MicOff className="w-16 h-16" /> : <Mic className="w-16 h-16" />}
            </button>

            {isRecording && (
              <div className="flex items-center gap-1.5 h-12">
                <div className="w-2 bg-rose-500 rounded-full waveform-bar"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.2s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.4s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.1s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.3s]"></div>
              </div>
            )}

            <p className="text-xs font-extrabold text-slate-500">
              {isRecording ? "Listening... (बोला, ऐकत आहे)" : "Tap microphone button to speak / बोलण्यासाठी दाबा"}
            </p>
          </div>

          {/* Real-time STT Transcript Box */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Live Speech Transcript (मराठी STT 96% Confidence)</span>
              <span className="badge-verified">STT Active</span>
            </div>
            <p className="text-base font-semibold text-slate-800 leading-relaxed italic">
              "{speechTranscript}"
            </p>
          </div>

          {/* Extracted Clinical Entities from Speech */}
          <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 text-left space-y-2">
            <div className="text-xs font-bold text-teal-800 uppercase">Medical Facts Extracted from Voice:</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Chief Complaint:</strong> Chest Discomfort (~3 weeks)
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Known Condition:</strong> Type 2 Diabetes Mellitus
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Medication:</strong> Metformin 500mg reported verbally
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">BP Medication:</strong> Name & Dosage unverified
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(3)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(5)} className="kiosk-btn kiosk-btn-primary">
              Next: Guided Clarifications <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: ADAPTIVE QUESTION ENGINE */}
      {step === 5 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6">
          <div className="space-y-2">
            <span className="badge-warning text-xs font-bold">Adaptive Information Engine</span>
            <h3 className="text-2xl font-bold text-slate-900">Quick Clarification Questions</h3>
            <p className="text-sm text-slate-600">The system identified missing details from your speech. Please select an answer.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl border-2 border-amber-300 bg-amber-50/50 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                Question 1: Do you have paper prescriptions or discharge records for your medications?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button className="p-3 bg-white border-2 border-amber-400 rounded-xl font-bold text-amber-950 text-left hover:bg-amber-100 flex items-center justify-between">
                  Yes, I have paper records to scan <CheckCircle className="w-5 h-5 text-emerald-600" />
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 text-left hover:bg-slate-50">
                  No, I will describe to doctor
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                <HelpCircle className="w-5 h-5 text-teal-600" />
                Question 2: Do you have any known drug allergies?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <button className="p-3 bg-white border-2 border-teal-500 rounded-xl font-bold text-teal-900 text-left">
                  No Known Drug Allergies (NKDA)
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 text-left">
                  Yes, allergic to Sulfa / Penicillin
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 text-left">
                  Not sure
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(4)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(6)} className="kiosk-btn kiosk-btn-primary">
              Scan Paper Documents <Camera className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: PHYSICAL DOCUMENT SCANNER */}
      {step === 6 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="badge-verified text-xs font-bold">Document Intelligence & OCR</span>
              <h3 className="text-2xl font-bold text-slate-900">Scan Your Physical Medical Records</h3>
              <p className="text-sm text-slate-600">Show your paper prescriptions, blood reports, or discharge summaries to the camera.</p>
            </div>
            <button
              onClick={handleAddScan}
              disabled={isScanning}
              className="kiosk-btn kiosk-btn-primary text-base py-3 px-6"
            >
              <Camera className="w-6 h-6" /> {isScanning ? "Scanning..." : "Scan New Paper Record"}
            </button>
          </div>

          {/* Camera Viewfinder Simulation */}
          <div className="relative bg-slate-900 rounded-2xl h-56 flex flex-col items-center justify-center text-white overflow-hidden border-4 border-dashed border-teal-500">
            <Camera className="w-12 h-12 text-teal-400 animate-bounce mb-2" />
            <div className="text-sm font-bold">Camera Scanner Frame</div>
            <div className="text-xs text-slate-400">Position paper record within green boundary • Quality Score: 95%</div>
            <div className="absolute inset-4 border-2 border-teal-400/60 rounded-xl pointer-events-none"></div>
          </div>

          {/* List of Scanned Documents */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Scanned & Classified Documents ({scannedDocs.length})</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {scannedDocs.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{doc.type}</span>
                    <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded">{doc.date}</span>
                  </div>
                  <div className="text-xs text-slate-600 italic">File: {doc.file}</div>
                  <div className="text-xs bg-white p-2 rounded-xl border border-slate-200 font-medium text-slate-800">
                    {doc.entities}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(5)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(7)} className="kiosk-btn kiosk-btn-primary">
              Review Final Summary <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: PATIENT REVIEW & SUBMISSION */}
      {step === 7 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6">
          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
            <div>
              <h3 className="text-xl font-bold text-emerald-950">Pre-Consultation Summary Ready!</h3>
              <p className="text-xs text-emerald-800 font-medium">Your voice story and paper documents have been structured for your doctor.</p>
            </div>
          </div>

          {/* Reconstructed Patient Timeline */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 uppercase">Reconstructed Clinical History Timeline</h4>
            <div className="border-l-4 border-teal-500 pl-4 space-y-4 text-xs">
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">2021 (Approximate)</span>
                <p className="font-semibold text-slate-800 mt-1">Diagnosed with Type 2 Diabetes Mellitus</p>
                <p className="text-slate-500">Source: Patient Verbal History</p>
              </div>
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">10/01/2025</span>
                <p className="font-semibold text-slate-800 mt-1">OPD Visit & Prescription: Amlodipine 5mg OD</p>
                <p className="text-slate-500">Source: Scanned Prescription Document</p>
              </div>
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">14/06/2025</span>
                <p className="font-semibold text-slate-800 mt-1">Hospitalization Discharge & Lab: HbA1c 8.2%, Metformin 850mg BD</p>
                <p className="text-slate-500">Source: Discharge Summary & Metropolis Pathology Report</p>
              </div>
              <div>
                <span className="font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded">Today (2026 OPD Arrival)</span>
                <p className="font-semibold text-slate-800 mt-1">Current Complaint: Chest Discomfort (~3 weeks)</p>
                <p className="text-slate-500">Source: Multimodal Voice Capture</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <div className="text-center space-y-2">
              <span className="text-xs text-slate-500 font-medium block">Everything looks good! Proceed to Consultation Room #4.</span>
              <button
                onClick={() => alert("Summary dispatched to Doctor Dashboard!")}
                className="kiosk-btn kiosk-btn-primary w-full"
              >
                Send to Doctor's Screen <CheckCircle className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
