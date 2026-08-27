import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Camera, CheckCircle, Volume2, Shield, ArrowRight, RefreshCw, AlertCircle, FileText, Globe, UserCheck, HelpCircle, QrCode, Sparkles, Scan, FileCheck, Info, PlayCircle, TouchpadIcon, Lock, Check, X, ArrowLeft, Send, PhoneCall } from 'lucide-react';

export default function PatientKiosk({ activeScene }) {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('hi');
  const [consentGranted, setConsentGranted] = useState(false);
  const [inputMode, setInputMode] = useState('voice');
  const [idMethod, setIdMethod] = useState('abha');

  // Voice Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [speechTranscript, setSpeechTranscript] = useState("मुझे 3 हफ्ते से छाती में दर्द है और मैं शुगर की दवाई लेता हूँ।");
  const [sttProcessed, setSttProcessed] = useState(false);

  // Document Scan state
  const [scannedDocs, setScannedDocs] = useState([
    { id: 'doc-01', type: 'Discharge Summary', file: 'sahya_discharge_2025.png', date: '14/06/2025', entities: 'Metformin 850mg BD, Amlodipine 5mg', confidence: '96%', quality: 'Optimal' },
    { id: 'doc-02', type: 'Prescription', file: 'opd_prescription_handwritten.png', date: '10/01/2025', entities: 'Metformin 500mg (Handwritten flag)', confidence: '84%', quality: 'Fair' },
    { id: 'doc-03', type: 'Laboratory Report', file: 'blood_report_metropolis.png', date: '14/06/2025', entities: 'HbA1c: 8.2%', confidence: '99%', quality: 'Optimal' }
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showQrModal, setShowQrModal] = useState(false);

  // WhatsApp Dispatcher state
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("+91 98230 11204");
  const [waSending, setWaSending] = useState(false);
  const [waSentSuccess, setWaSentSuccess] = useState(false);

  // Sync with SIH Demo Stepper
  useEffect(() => {
    if (activeScene === 1) setStep(1);
    if (activeScene === 2) setStep(2);
    if (activeScene === 3) setStep(3);
    if (activeScene === 4) setStep(4);
    if (activeScene === 5) setStep(5);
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
      playAudioGuidance("Please describe your health problem clearly.");
      setTimeout(() => {
        setIsRecording(false);
        setSttProcessed(true);
      }, 4000);
    }
  };

  const handleAddScan = () => {
    setIsScanning(true);
    setScanProgress(15);
    setTimeout(() => setScanProgress(55), 400);
    setTimeout(() => setScanProgress(90), 900);
    setTimeout(() => {
      setScanProgress(100);
      setIsScanning(false);
      setScannedDocs([
        ...scannedDocs,
        { id: `doc-0${scannedDocs.length+1}`, type: 'Imaging Report', file: 'chest_xray_report.png', date: '20/01/2026', entities: 'Normal Cardiac Shadow, Clear Lung Fields', confidence: '97%', quality: 'Optimal' }
      ]);
    }, 1400);
  };

  const handleSendWhatsApp = () => {
    setWaSending(true);
    setTimeout(() => {
      setWaSending(false);
      setWaSentSuccess(true);
      setTimeout(() => setWaSentSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      
      {/* MediKiosk Header & Step Indicator */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#22685d] text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-[#22685d]/30">
              {step}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {step === 1 && "Welcome to MediKiosk"}
                {step === 2 && "Identify Yourself & ABHA Link"}
                {step === 3 && "Your Consent Matters"}
                {step === 4 && "Choose Input Mode & Chief Complaint"}
                {step === 5 && "Guided Health Clarifications"}
                {step === 6 && "Scan Medical Documents"}
                {step === 7 && "Review Medical History & OPD Token"}
              </h2>
              <p className="text-xs text-slate-500 font-semibold">Step {step} of 7 • Token #A-42 (Patient: Rameshchandra Patil, 65M)</p>
            </div>
          </div>

          <button
            onClick={() => playAudioGuidance("Please listen to the prompt instructions.")}
            className="bg-teal-50 hover:bg-teal-100 text-[#22685d] px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border border-teal-200 transition-all shadow-sm active:scale-95"
          >
            <Volume2 className="w-4 h-4 text-[#22685d] animate-bounce" /> Listen / आवाज ऐका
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
                  ? 'bg-[#22685d] ring-2 ring-teal-300'
                  : s < step
                  ? 'bg-teal-400'
                  : 'bg-slate-200'
              }`}
              title={`Jump to Step ${s}`}
            ></div>
          ))}
        </div>
      </div>

      {/* STEP 1: WELCOME & LANGUAGE SELECTION */}
      {step === 1 && (
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-8 text-center relative overflow-hidden">
          <div className="space-y-3">
            <span className="badge-info text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> MediKiosk AI Clinical Intake
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Welcome to MediKiosk</h3>
            <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
              Capture your complete medical story before the doctor enters the room. Select your preferred language for the entire session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setLanguage(l.id)}
                className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
                  language === l.id
                    ? 'border-[#22685d] bg-teal-50/80 text-teal-950 shadow-md ring-2 ring-teal-200'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                }`}
              >
                <div>
                  <div className="font-extrabold text-base">{l.label}</div>
                  <div className="text-xs text-slate-500 italic mt-0.5">"{l.sample}"</div>
                </div>
                {language === l.id && <CheckCircle className="w-5 h-5 text-[#22685d]" />}
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              onClick={() => { setStep(2); playAudioGuidance("Please identify yourself."); }}
              className="kiosk-btn kiosk-btn-primary w-full max-w-md"
            >
              Continue / आगे बढ़ें <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-xs text-slate-500 font-medium flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-[#22685d]" /> Consent-first • Encrypted • ABDM-ready
          </div>
        </div>
      )}

      {/* STEP 2: IDENTIFICATION & ABHA METHOD */}
      {step === 2 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Identify Yourself</h3>
            <p className="text-sm text-slate-600">Choose any one method below to access your OPD session.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setIdMethod('abha')}
              className={`p-5 rounded-2xl border-2 text-left transition-all ${
                idMethod === 'abha'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="font-bold text-lg text-slate-900">ABHA ID</div>
              <p className="text-xs text-slate-500 mt-1">91-8823-1049-2094 (Linked via ABDM)</p>
            </button>

            <button
              onClick={() => setIdMethod('qr')}
              className={`p-5 rounded-2xl border-2 text-left transition-all ${
                idMethod === 'qr'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="font-bold text-lg text-slate-900">Scan QR Code</div>
              <p className="text-xs text-slate-500 mt-1">Scan digital health card QR code</p>
            </button>

            <button
              onClick={() => setIdMethod('hosp_id')}
              className={`p-5 rounded-2xl border-2 text-left transition-all ${
                idMethod === 'hosp_id'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="font-bold text-lg text-slate-900">Hospital Reg No.</div>
              <p className="text-xs text-slate-500 mt-1">OPD Registration #OPD-2026-9041</p>
            </button>

            <button
              onClick={() => setIdMethod('new')}
              className={`p-5 rounded-2xl border-2 text-left transition-all ${
                idMethod === 'new'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="font-bold text-lg text-slate-900">New Registration</div>
              <p className="text-xs text-slate-500 mt-1">First-time OPD visitor setup</p>
            </button>
          </div>

          <div className="flex justify-between items-center pt-4">
            <button onClick={() => setStep(1)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(3)} className="kiosk-btn kiosk-btn-primary">
              Continue <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CONSENT MATTERS */}
      {step === 3 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-[#22685d]">
            <Shield className="w-8 h-8 text-[#22685d]" />
            <h3 className="text-2xl font-black text-slate-900">Your Consent Matters</h3>
          </div>

          <p className="text-sm text-slate-600">
            We will ask questions about your health and scan your medical documents to prepare your medical history for the doctor.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block text-sm">What we collect</strong>
              <p className="text-slate-600">Your symptoms, medical history, medications, allergies, and scanned paper records.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block text-sm">Why we collect it</strong>
              <p className="text-slate-600">To prepare a complete history so your doctor can focus on treating you.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block text-sm">Who can access it</strong>
              <p className="text-slate-600">Only your treating doctor and authorized hospital staff. Your data is encrypted.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <strong className="text-slate-900 font-bold block text-sm">You can withdraw anytime</strong>
              <p className="text-slate-600">You can stop and ask to delete your information at any point.</p>
            </div>
          </div>

          <label className="flex items-start gap-4 p-5 rounded-2xl border-2 border-slate-300 bg-slate-50/50 cursor-pointer hover:border-[#22685d] transition-all">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(e) => setConsentGranted(e.target.checked)}
              className="w-6 h-6 mt-1 text-[#22685d] rounded focus:ring-[#22685d]"
            />
            <span className="text-base font-bold text-slate-800">
              I Understand & Give Consent / मी सहमत आहे
            </span>
          </label>

          <div className="flex justify-between items-center pt-4">
            <button onClick={() => setStep(2)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button
              disabled={!consentGranted}
              onClick={() => setStep(4)}
              className={`kiosk-btn ${consentGranted ? 'kiosk-btn-primary' : 'bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed'}`}
            >
              Continue to Intake <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: INPUT MODE & CHIEF COMPLAINT */}
      {step === 4 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-8 text-center">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900">How would you like to provide your medical information?</h3>
            <p className="text-sm text-slate-600">Choose one method that you prefer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto">
            <button
              onClick={() => setInputMode('voice')}
              className={`p-6 rounded-2xl border-2 text-left transition-all ${
                inputMode === 'voice'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md ring-2 ring-teal-200'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <Mic className="w-8 h-8 text-[#22685d]" />
                <div>
                  <div className="font-extrabold text-lg">Voice</div>
                  <p className="text-xs text-slate-500 font-normal">Answer the questions naturally by speaking</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setInputMode('touch')}
              className={`p-6 rounded-2xl border-2 text-left transition-all ${
                inputMode === 'touch'
                  ? 'border-[#22685d] bg-teal-50/80 text-teal-950 font-bold shadow-md ring-2 ring-teal-200'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <TouchpadIcon className="w-8 h-8 text-[#22685d]" />
                <div>
                  <div className="font-extrabold text-lg">Touch Screen</div>
                  <p className="text-xs text-slate-500 font-normal">Answer the questions using the touchscreen</p>
                </div>
              </div>
            </button>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 text-left">
            <h4 className="font-extrabold text-base text-slate-900">What brings you to the hospital today?</h4>
            
            {inputMode === 'voice' ? (
              <div className="py-4 flex flex-col items-center justify-center space-y-4">
                <button
                  onClick={handleStartVoice}
                  className={`w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-xl transition-all transform active:scale-95 ${
                    isRecording
                      ? 'bg-rose-600 text-white animate-pulse ring-8 ring-rose-200'
                      : 'bg-[#22685d] hover:bg-[#1c534b] text-white ring-8 ring-teal-100'
                  }`}
                >
                  {isRecording ? <MicOff className="w-12 h-12" /> : <Mic className="w-12 h-12" />}
                  <span className="text-[10px] font-bold uppercase mt-1">
                    {isRecording ? `${recordingSeconds}s • Stop` : "Tap and speak"}
                  </span>
                </button>

                <p className="text-xs font-bold text-slate-500">
                  {isRecording ? "Listening... Tap to stop" : "Tap and speak your main health problem"}
                </p>

                <div className="w-full bg-white p-4 rounded-2xl border border-slate-200 text-xs">
                  <span className="font-bold text-slate-500 block mb-1">You said:</span>
                  <p className="text-sm font-semibold text-slate-800 italic">"{speechTranscript}"</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 text-left hover:border-[#22685d]">
                  Chest Discomfort / Pain
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 text-left hover:border-[#22685d]">
                  Stomach Pain / Gastric
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 text-left hover:border-[#22685d]">
                  Diabetes & High Blood Sugar
                </button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 text-left hover:border-[#22685d]">
                  Hypertension / Blood Pressure
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(3)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(5)} className="kiosk-btn kiosk-btn-primary">
              This is correct — Continue <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: GUIDED CLINICAL CLARIFICATIONS */}
      {step === 5 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-2">
            <span className="badge-warning text-xs font-bold">MediKiosk AI Follow-up</span>
            <h3 className="text-2xl font-black text-slate-900">Guided Clinical Questions</h3>
            <p className="text-sm text-slate-600">Question 1 of 2 • Clarifying missing details</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl border-2 border-amber-300 bg-amber-50/50 space-y-3">
              <div className="flex items-center gap-2 text-amber-950 font-bold text-base">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                Do you have paper prescriptions or discharge records for your medications?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-bold">
                <button className="p-4 bg-white border-2 border-amber-400 rounded-xl text-amber-950 text-left hover:bg-amber-100 flex items-center justify-between shadow-sm">
                  <span>Yes, I have paper records to scan</span>
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </button>
                <button className="p-4 bg-white border border-slate-200 rounded-xl text-slate-700 text-left hover:bg-slate-50 font-semibold">
                  No, I will describe to doctor
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                <HelpCircle className="w-5 h-5 text-[#22685d] flex-shrink-0" />
                Do you have any known drug allergies?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs font-bold">
                <button className="p-3.5 bg-white border-2 border-[#22685d] rounded-xl text-[#22685d] text-left shadow-sm">
                  No Known Drug Allergies (NKDA)
                </button>
                <button className="p-3.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-left font-medium">
                  Yes, allergic to Sulfa / Penicillin
                </button>
                <button className="p-3.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-left font-medium">
                  Not sure
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(4)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(6)} className="kiosk-btn kiosk-btn-primary">
              Scan Document <Camera className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: DOCUMENT SCANNING & OCR RESULTS */}
      {step === 6 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="badge-verified text-xs font-bold">Document Intelligence & OCR</span>
              <h3 className="text-2xl font-black text-slate-900">Now let's add your previous medical documents</h3>
              <p className="text-sm text-slate-600">Place your document inside the frame and tap scan.</p>
            </div>
            <button
              onClick={handleAddScan}
              disabled={isScanning}
              className="kiosk-btn kiosk-btn-primary text-base py-3 px-6 shadow-md"
            >
              <Camera className="w-6 h-6" /> {isScanning ? `Scanning ${scanProgress}%` : "Scan Document"}
            </button>
          </div>

          <div className="relative bg-slate-950 rounded-3xl h-64 flex flex-col items-center justify-center text-white overflow-hidden border-4 border-dashed border-[#22685d] shadow-inner">
            {isScanning ? (
              <div className="flex flex-col items-center space-y-3 z-20">
                <Scan className="w-12 h-12 text-teal-400 animate-spin" />
                <div className="text-sm font-bold">Analyzing your document... {scanProgress}%</div>
                <div className="w-48 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                </div>
              </div>
            ) : (
              <>
                <Camera className="w-12 h-12 text-teal-400 mb-2 animate-bounce" />
                <div className="text-sm font-extrabold text-white">Place document inside the frame</div>
                <div className="text-xs text-slate-400 mt-1">OCR Analysis Active • Quality Score: <strong className="text-emerald-400">95% Optimal</strong></div>
                <div className="absolute inset-6 border-2 border-teal-400/60 rounded-2xl pointer-events-none border-dashed"></div>
              </>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">OCR Results ({scannedDocs.length} Documents)</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {scannedDocs.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{doc.type}</span>
                    <span className="text-[10px] bg-teal-100 text-[#22685d] font-bold px-2 py-0.5 rounded">{doc.date}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono italic">File: {doc.file}</div>
                  <div className="text-xs bg-white p-2.5 rounded-xl border border-slate-200 font-medium text-slate-800">
                    {doc.entities}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold pt-1 border-t">
                    <span>Confidence: {doc.confidence}</span>
                    <span className="text-[#22685d] font-bold">{doc.quality}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button onClick={() => setStep(5)} className="kiosk-btn kiosk-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(7)} className="kiosk-btn kiosk-btn-primary">
              View Timeline <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: REVIEW & SUBMIT TO DOCTOR */}
      {step === 7 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          
          {/* Success Banner */}
          <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-emerald-950">Your history is ready!</h3>
                <p className="text-xs text-emerald-800 font-medium">Please review your information before we send it to your doctor.</p>
              </div>
            </div>

            {/* Action Buttons: WhatsApp & Token Receipt */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowWhatsAppModal(true)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-700/20 active:scale-95 transition-all"
              >
                <PhoneCall className="w-4 h-4 text-emerald-300" /> WhatsApp Summary
              </button>
              
              <button
                onClick={() => setShowQrModal(true)}
                className="bg-[#22685d] hover:bg-[#1c534b] text-white text-xs font-extrabold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <QrCode className="w-4 h-4" /> Token Receipt
              </button>
            </div>
          </div>

          {/* Toast Notification when WhatsApp Sent */}
          {waSentSuccess && (
            <div className="bg-emerald-600 text-white p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between shadow-lg animate-bounce">
              <span>✅ WhatsApp Summary & OPD Token successfully dispatched to {mobileNumber}!</span>
              <X className="w-4 h-4 cursor-pointer" onClick={() => setWaSentSuccess(false)} />
            </div>
          )}

          {/* Timeline Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Medical Timeline</h4>
            <div className="border-l-4 border-[#22685d] pl-4 space-y-4 text-xs">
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
              onClick={() => alert("Submitted to Doctor! Please proceed to the consultation room.")}
              className="kiosk-btn kiosk-btn-primary w-full md:w-auto"
            >
              Submit to Doctor <CheckCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp Dispatcher & Phone Preview Modal */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                  WA
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-base">WhatsApp Summary Dispatcher</h3>
                  <p className="text-[11px] text-slate-500">Send instant digital record to patient phone</p>
                </div>
              </div>
              <button onClick={() => setShowWhatsAppModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Number Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Patient Mobile Number (WhatsApp):</label>
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-mono text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                placeholder="+91 98230 11204"
              />
            </div>

            {/* Authentic WhatsApp Message Preview Card */}
            <div className="bg-[#0b141a] p-4 rounded-2xl space-y-3 font-sans border border-slate-800 shadow-inner">
              <div className="bg-[#005c4b] text-white p-3.5 rounded-2xl rounded-tr-none max-w-sm ml-auto space-y-2 text-xs shadow-md">
                <div className="font-bold text-emerald-200 border-b border-emerald-600/60 pb-1">
                  🏥 ClinSetu / MediKiosk OPD Summary
                </div>
                <div className="space-y-1 text-[11px] leading-relaxed">
                  <div>👤 <strong>Patient:</strong> Rameshchandra Patil</div>
                  <div>🎫 <strong>OPD Token:</strong> A-42 (Cardiology - Room #4)</div>
                  <div>🆔 <strong>ABHA ID:</strong> 91-8823-1049-2094</div>
                  <div>📋 <strong>Chief Complaint:</strong> Chest Discomfort (~3 weeks)</div>
                  <div>💊 <strong>Verified Meds:</strong> Metformin 500mg BD, Amlodipine 5mg</div>
                  <div>🔬 <strong>Key Lab:</strong> HbA1c 8.2% (14/06/2025)</div>
                </div>

                {/* QR Code Embedded in WA message */}
                <div className="bg-white p-2 rounded-xl text-center text-slate-900 space-y-1">
                  <QrCode className="w-16 h-16 mx-auto text-slate-900" />
                  <span className="text-[9px] font-extrabold uppercase tracking-wider block">Scan for Digital EHR</span>
                </div>

                <div className="text-[9px] text-emerald-200/80 text-right font-mono">
                  19:42 ✓✓ Delivered
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="text-xs text-slate-500 font-bold hover:text-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSendWhatsApp}
                disabled={waSending}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-md active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" /> {waSending ? "Sending via WhatsApp API..." : "Send to WhatsApp Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Token QR Code Receipt Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-sm w-full rounded-3xl p-6 text-center space-y-4 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-[#22685d] flex items-center justify-center mx-auto font-black text-xl">
              A-42
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-lg">Token Number: A-42</h3>
              <p className="text-xs text-slate-500 font-medium">Department: Cardiology OPD • Room #4</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-center">
              <div className="w-36 h-36 border-4 border-slate-900 p-2 rounded-xl flex flex-col items-center justify-center bg-white">
                <QrCode className="w-28 h-28 text-slate-900" />
              </div>
            </div>

            <div className="text-[11px] text-slate-500 font-mono">
              ABHA: 91-8823-1049-2094 • Time to complete: 2.3 min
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
