import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Camera, CheckCircle, Volume2, Shield, ArrowRight, RefreshCw, AlertCircle, FileText, Globe, UserCheck, HelpCircle, QrCode, Sparkles, Scan, FileCheck, Info, PlayCircle } from 'lucide-react';

export default function PatientKiosk({ activeScene }) {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('mr');
  const [consentGranted, setConsentGranted] = useState(false);
  
  // Voice Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [speechTranscript, setSpeechTranscript] = useState("मला तीन आठवड्यांपासून छातीत अस्वस्थता जाणवत आहे. मी साखरेची ५०० मिग्रॅ गोळी घेतो.");
  const [sttProcessed, setSttProcessed] = useState(false);

  // Document Scan state
  const [scannedDocs, setScannedDocs] = useState([
    { id: 'doc-01', type: 'Discharge Summary', file: 'sahya_discharge_2025.png', date: '14/06/2025', entities: 'Metformin 850mg BD, Amlodipine 5mg', confidence: '96%', quality: 'High' },
    { id: 'doc-02', type: 'Prescription', file: 'opd_prescription_handwritten.png', date: '10/01/2025', entities: 'Metformin 500mg (Handwritten flag)', confidence: '84%', quality: 'Fair (Handwritten)' },
    { id: 'doc-03', type: 'Laboratory Report', file: 'blood_report_metropolis.png', date: '14/06/2025', entities: 'HbA1c: 8.2%', confidence: '99%', quality: 'High' }
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showQrModal, setShowQrModal] = useState(false);

  // Sync with SIH Demo Stepper
  useEffect(() => {
    if (activeScene === 1) setStep(1);
    if (activeScene === 2) setStep(2);
    if (activeScene === 3) setStep(4);
    if (activeScene === 4) setStep(5);
    if (activeScene === 5) setStep(6);
    if (activeScene === 6) setStep(6);
    if (activeScene === 7) setStep(7);
  }, [activeScene]);

  // Recording timer effect
  useEffect(() => {
    let interval = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const languages = [
    { id: 'hi', label: 'हिंदी (Hindi)', status: 'production', sample: 'मुझे 3 हफ्ते से छाती में दर्द है' },
    { id: 'mr', label: 'मराठी (Marathi)', status: 'production', sample: 'मला ३ आठवड्यांपासून छातीत दुखत आहे' },
    { id: 'gu', label: 'ગુજરાતી (Gujarati)', status: 'production', sample: 'મને ૩ અઠવાડિયાથી છાતીમાં દુખાવો છે' },
    { id: 'ta', label: 'தமிழ் (Tamil)', status: 'prototype_eval', sample: 'எனக்கு 3 வாரங்களாக நெஞ்சு வலி உள்ளது' },
    { id: 'te', label: 'తెలుగు (Telugu)', status: 'prototype_eval', sample: 'నాకు 3 వారాలుగా ఛాతీలో నొప్పుగా ఉంది' },
    { id: 'kn', label: 'ಕನ್ನಡ (Kannada)', status: 'prototype_eval', sample: 'ನನಗೆ 3 ವಾರಗಳಿಂದ ಎದೆ ನೋವು ಇದೆ' },
    { id: 'ml', label: 'മലയാളം (Malayalam)', status: 'prototype_eval', sample: 'എനിക്ക് 3 ആഴ്ചയായി നെഞ്ചുവേദനയുണ്ട്' },
    { id: 'or', label: 'ଓଡ଼ିଆ (Odia)', status: 'prototype_eval', sample: 'ମୋର ୩ ସପ୍ତାହ ଧରି ଛାତିରେ ଯନ୍ତ୍ରଣା ହେଉଛି' },
    { id: 'bn', label: 'বাংলা (Bengali)', status: 'prototype_eval', sample: 'আমার ৩ সপ্তাহ ধরে বুকে ব্যথা করছে' },
    { id: 'en', label: 'English', status: 'production', sample: 'I have chest discomfort for 3 weeks' },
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
    if (isRecording) {
      setIsRecording(false);
      setSttProcessed(true);
    } else {
      setIsRecording(true);
      setSttProcessed(false);
      playAudioGuidance("कृपया आपली अडचण स्पष्ट बोला.");
      setTimeout(() => {
        setIsRecording(false);
        setSttProcessed(true);
      }, 4000);
    }
  };

  const handleAddScan = () => {
    setIsScanning(true);
    setScanProgress(10);
    const p1 = setTimeout(() => setScanProgress(45), 400);
    const p2 = setTimeout(() => setScanProgress(85), 900);
    const p3 = setTimeout(() => {
      setScanProgress(100);
      setIsScanning(false);
      setScannedDocs([
        ...scannedDocs,
        { id: `doc-0${scannedDocs.length+1}`, type: 'Imaging Report', file: 'chest_xray_report.png', date: '20/01/2026', entities: 'Normal Cardiac Shadow, Clear Lung Fields', confidence: '97%', quality: 'High' }
      ]);
    }, 1400);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* Kiosk Header with Visual Step Indicator */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-teal-600/30">
              {step}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {step === 1 && "Welcome to ClinSetu OPD Kiosk"}
                {step === 2 && "Language Selection / भाषा निवडा"}
                {step === 3 && "Patient Consent / रुग्ण संमती पत्र"}
                {step === 4 && "Natural Voice History Acquisition"}
                {step === 5 && "Guided Clinical Follow-ups"}
                {step === 6 && "Physical Document Intelligence & Camera Scanner"}
                {step === 7 && "Pre-Consultation Summary Review"}
              </h2>
              <p className="text-xs text-slate-500 font-semibold">Step {step} of 7 • OPD Token #A-42 (Patient: Rameshchandra Patil, 65M)</p>
            </div>
          </div>

          <button
            onClick={() => playAudioGuidance("कृपया पडद्यावरील हिरवे बटण दाबा.")}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border border-amber-300 transition-all shadow-sm active:scale-95"
          >
            <Volume2 className="w-4 h-4 text-amber-700 animate-bounce" /> Audio Assistant / आवाज ऐका
          </button>
        </div>

        {/* Multi-step Progress Bar */}
        <div className="grid grid-cols-7 gap-1.5 pt-1">
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <div
              key={s}
              onClick={() => setStep(s)}
              className={`h-2 rounded-full cursor-pointer transition-all ${
                s === step
                  ? 'bg-teal-600 ring-2 ring-teal-300'
                  : s < step
                  ? 'bg-teal-400'
                  : 'bg-slate-200'
              }`}
              title={`Jump to Step ${s}`}
            ></div>
          ))}
        </div>
      </div>

      {/* STEP 1: WELCOME SCREEN */}
      {step === 1 && (
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>
          
          <div className="space-y-3 relative z-10">
            <span className="badge-verified text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Purpose-Built OPD Pre-Consultation System
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">ClinSetu OPD Kiosk</h3>
            <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
              Record your medical history before seeing the doctor using your <strong className="text-teal-700">voice</strong>, <strong className="text-teal-700">touchscreen</strong>, or <strong className="text-teal-700">paper records</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto relative z-10">
            <button
              onClick={() => { setStep(2); playAudioGuidance("भाषा निवडा"); }}
              className="kiosk-btn kiosk-btn-primary group"
            >
              <UserCheck className="w-8 h-8 group-hover:scale-110 transition-transform" /> 
              <span>Start Visit / नवीन भेट</span>
            </button>
            <button
              onClick={() => setStep(2)}
              className="kiosk-btn kiosk-btn-secondary group"
            >
              <RefreshCw className="w-7 h-7 text-slate-600 group-hover:rotate-180 transition-transform duration-500" /> 
              <span>ABHA Quick Link</span>
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 flex items-center justify-center gap-2 relative z-10 font-medium">
            <Shield className="w-4 h-4 text-teal-600" /> ABHA & ABDM Ecosystem Linked • DISHA / HIPAA Encrypted Safe
          </div>
        </div>
      )}

      {/* STEP 2: LANGUAGE SELECT */}
      {step === 2 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Select Your Regional Language / भाषा निवडा</h3>
            <p className="text-sm text-slate-600">Choose the language you speak naturally.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setLanguage(l.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                  language === l.id
                    ? 'border-teal-600 bg-teal-50/80 text-teal-950 shadow-md ring-2 ring-teal-200'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                }`}
              >
                <div>
                  <div className="font-extrabold text-lg">{l.label}</div>
                  <div className="text-xs text-slate-500 italic mt-0.5 font-sans font-normal">"{l.sample}"</div>
                </div>
                <div className="text-right">
                  {l.status === 'production' ? (
                    <span className="badge-verified text-[10px]">Production</span>
                  ) : (
                    <span className="badge-warning text-[10px]">Model Eval</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-between items-center">
            <button onClick={() => setStep(1)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(3)} className="kiosk-btn kiosk-btn-primary">
              Continue / पुढे चला <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CONSENT */}
      {step === 3 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-teal-700">
            <Shield className="w-8 h-8 text-teal-600" />
            <h3 className="text-2xl font-extrabold text-slate-900">Patient Consent & Security / संमती पत्र</h3>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-slate-700 text-sm space-y-3 leading-relaxed">
            <p className="font-bold text-slate-900 text-base">How your health information is used:</p>
            <ul className="space-y-2 text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                <span>Your spoken history and scanned paper documents are converted into a summary for your doctor.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                <span>Only authorized hospital clinicians can view your pre-consultation summary.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                <span>Linked with your ABHA ID (<span className="font-mono text-slate-900 font-bold">91-8823-1049-2094</span>) for consent-based health record sharing.</span>
              </li>
            </ul>
          </div>

          <label className="flex items-start gap-4 p-5 rounded-2xl border-2 border-slate-300 bg-slate-50/50 cursor-pointer hover:border-teal-500 transition-all">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(e) => setConsentGranted(e.target.checked)}
              className="w-6 h-6 mt-1 text-teal-600 rounded focus:ring-teal-500"
            />
            <span className="text-base font-bold text-slate-800">
              I understand and consent to recording my medical history and scanning my paper records. / मी सहमत आहे.
            </span>
          </label>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(2)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button
              disabled={!consentGranted}
              onClick={() => setStep(4)}
              className={`kiosk-btn ${consentGranted ? 'kiosk-btn-primary' : 'bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed'}`}
            >
              Voice History Mode <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: VOICE HISTORY MODE */}
      {step === 4 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-8 text-center">
          <div className="space-y-2">
            <span className="badge-info text-xs uppercase tracking-wider font-bold">Multimodal STT Mode</span>
            <h3 className="text-2xl font-bold text-slate-900">Describe Your Health Problem / तुमची समस्या सांगा</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Speak naturally in Marathi or Hindi. Tap the button and describe your symptoms.
            </p>
          </div>

          {/* Animated Microphone & Frequency Visualizer */}
          <div className="py-6 flex flex-col items-center justify-center space-y-4">
            <button
              onClick={handleStartVoice}
              className={`w-36 h-36 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all transform active:scale-95 ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse ring-8 ring-rose-200'
                  : 'bg-teal-600 hover:bg-teal-700 text-white ring-8 ring-teal-100'
              }`}
            >
              {isRecording ? <MicOff className="w-14 h-14" /> : <Mic className="w-14 h-14" />}
              <span className="text-[11px] font-bold uppercase tracking-wider mt-1">
                {isRecording ? `${recordingSeconds}s • Stop` : "Tap to Speak"}
              </span>
            </button>

            {isRecording ? (
              <div className="flex items-center gap-1.5 h-12">
                <div className="w-2 bg-rose-500 rounded-full waveform-bar"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.2s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.4s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.1s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.3s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.5s]"></div>
              </div>
            ) : (
              <p className="text-xs font-bold text-slate-500">Listening active • Local STT Model Ready</p>
            )}
          </div>

          {/* Live Transcript Display Box */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Live Marathi STT Transcript (96% Confidence)</span>
              <span className="badge-verified">STT Extracted</span>
            </div>
            <p className="text-base font-semibold text-slate-800 leading-relaxed italic bg-white p-3 rounded-xl border border-slate-200">
              "{speechTranscript}"
            </p>
          </div>

          {/* Extracted Facts Matrix */}
          <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 text-left space-y-2">
            <div className="text-xs font-bold text-teal-900 uppercase">Extracted Medical Entities from Voice:</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Chief Complaint:</strong> Chest Discomfort (~3 weeks)
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Known Condition:</strong> Type 2 Diabetes Mellitus
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">Medication:</strong> Metformin 500mg (Spoken verbally)
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                <strong className="text-slate-900">BP Tablet:</strong> Unspecified dosage
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(3)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(5)} className="kiosk-btn kiosk-btn-primary">
              Adaptive Clarifications <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: ADAPTIVE QUESTION ENGINE */}
      {step === 5 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-2">
            <span className="badge-warning text-xs font-bold">Adaptive Information Engine</span>
            <h3 className="text-2xl font-extrabold text-slate-900">Targeted Clinical Follow-ups</h3>
            <p className="text-sm text-slate-600">The system detected missing information in your speech. Please select an option.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl border-2 border-amber-300 bg-amber-50/50 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                Question 1: Do you have paper prescriptions or discharge records for your medications?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button className="p-4 bg-white border-2 border-amber-400 rounded-xl font-bold text-amber-950 text-left hover:bg-amber-100 flex items-center justify-between shadow-sm">
                  <span>Yes, I have paper records to scan</span>
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </button>
                <button className="p-4 bg-white border border-slate-200 rounded-xl font-semibold text-slate-700 text-left hover:bg-slate-50">
                  No, I will describe to doctor
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                <HelpCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
                Question 2: Do you have any known drug allergies?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <button className="p-3.5 bg-white border-2 border-teal-500 rounded-xl font-bold text-teal-900 text-left shadow-sm">
                  No Known Drug Allergies (NKDA)
                </button>
                <button className="p-3.5 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 text-left">
                  Yes, allergic to Sulfa / Penicillin
                </button>
                <button className="p-3.5 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 text-left">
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
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="badge-verified text-xs font-bold">Document Intelligence & OCR</span>
              <h3 className="text-2xl font-bold text-slate-900">Scan Paper Medical Documents</h3>
              <p className="text-sm text-slate-600">Position paper prescriptions or discharge summaries in front of the camera.</p>
            </div>
            <button
              onClick={handleAddScan}
              disabled={isScanning}
              className="kiosk-btn kiosk-btn-primary text-base py-3 px-6 shadow-md"
            >
              <Camera className="w-6 h-6" /> {isScanning ? `Scanning ${scanProgress}%` : "Scan New Record"}
            </button>
          </div>

          {/* Interactive Camera Scanner Viewfinder */}
          <div className="relative bg-slate-950 rounded-3xl h-64 flex flex-col items-center justify-center text-white overflow-hidden border-4 border-dashed border-teal-500 shadow-inner">
            {isScanning ? (
              <div className="flex flex-col items-center space-y-3 z-20">
                <Scan className="w-12 h-12 text-teal-400 animate-spin" />
                <div className="text-sm font-bold">Processing Document OCR... {scanProgress}%</div>
                <div className="w-48 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                </div>
              </div>
            ) : (
              <>
                <Camera className="w-12 h-12 text-teal-400 mb-2 animate-bounce" />
                <div className="text-sm font-extrabold text-white">Camera Optical Viewfinder</div>
                <div className="text-xs text-slate-400 mt-1">Quality Assessment: <strong className="text-emerald-400">95% Optimal</strong> • Auto Perspective Correction Active</div>
                <div className="absolute inset-6 border-2 border-teal-400/60 rounded-2xl pointer-events-none border-dashed"></div>
              </>
            )}
          </div>

          {/* Scanned Documents Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Classified Medical Records ({scannedDocs.length})</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {scannedDocs.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{doc.type}</span>
                    <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded">{doc.date}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono italic">File: {doc.file}</div>
                  <div className="text-xs bg-white p-2.5 rounded-xl border border-slate-200 font-medium text-slate-800">
                    {doc.entities}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold pt-1 border-t">
                    <span>Confidence: {doc.confidence}</span>
                    <span className="text-teal-700 font-bold">{doc.quality}</span>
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
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-emerald-950">Pre-Consultation Summary Ready!</h3>
                <p className="text-xs text-emerald-800 font-medium">Your medical history is structured for your doctor before consultation.</p>
              </div>
            </div>
            <button
              onClick={() => setShowQrModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              <QrCode className="w-4 h-4" /> OPD Token Receipt
            </button>
          </div>

          {/* Timeline Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Unified Reconstructed Clinical Timeline</h4>
            <div className="border-l-4 border-teal-500 pl-4 space-y-4 text-xs">
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">2021 (Approximate)</span>
                <p className="font-bold text-slate-900 mt-1">Diagnosed with Type 2 Diabetes Mellitus</p>
                <p className="text-slate-500">Source: Patient Verbal History</p>
              </div>
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">10/01/2025</span>
                <p className="font-bold text-slate-900 mt-1">OPD Visit: Amlodipine 5mg OD for Hypertension</p>
                <p className="text-slate-500">Source: Scanned OPD Prescription</p>
              </div>
              <div>
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">14/06/2025</span>
                <p className="font-bold text-slate-900 mt-1">Hospitalization & Lab: Metformin 850mg BD, HbA1c 8.2%</p>
                <p className="text-slate-500">Source: Sahyadri Discharge Summary & Metropolis Lab</p>
              </div>
              <div>
                <span className="font-bold text-teal-900 bg-teal-100 px-2 py-0.5 rounded">Today (2026 OPD Arrival)</span>
                <p className="font-bold text-slate-900 mt-1">Current Complaint: Chest Discomfort (~3 weeks)</p>
                <p className="text-slate-500">Source: Multimodal Voice Acquisition</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => alert("Summary successfully dispatched to Doctor Dashboard!")}
              className="kiosk-btn kiosk-btn-primary w-full md:w-auto"
            >
              Send to Doctor Screen <CheckCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* OPD Token QR Code Receipt Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-sm w-full rounded-3xl p-6 text-center space-y-4 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center mx-auto font-black text-xl">
              A-42
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-lg">OPD Token Receipt</h3>
              <p className="text-xs text-slate-500 font-medium">Patient: Rameshchandra Patil (65M)</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-center">
              <div className="w-36 h-36 border-4 border-slate-900 p-2 rounded-xl flex flex-col items-center justify-center bg-white">
                <QrCode className="w-28 h-28 text-slate-900" />
              </div>
            </div>

            <div className="text-[11px] text-slate-500 font-mono">
              ABHA: 91-8823-1049-2094 • Room #4
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="bg-slate-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs w-full"
            >
              Close Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
