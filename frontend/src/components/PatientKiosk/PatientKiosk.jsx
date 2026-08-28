import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Camera, CheckCircle, Volume2, Shield, ArrowRight, RefreshCw, AlertCircle, FileText, Globe, UserCheck, HelpCircle, QrCode, Sparkles, Scan, FileCheck, Info, PlayCircle, TouchpadIcon, Lock, Check, X, ArrowLeft, Send, PhoneCall, RotateCcw, ChevronRight } from 'lucide-react';

export default function PatientKiosk({ activeScene }) {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('hi');
  const [consentGranted, setConsentGranted] = useState(false);
  const [showLegalMore, setShowLegalMore] = useState(false);
  
  // Voice Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [speechTranscript, setSpeechTranscript] = useState("मुझे 3 हफ्ते से छाती में दर्द है और मैं शुगर की दवाई लेता हूँ।");
  const [sttConfirmed, setSttConfirmed] = useState(false);

  // Adaptive Question State (One question per screen)
  const [onsetChoice, setOnsetChoice] = useState(null);

  // Document Scan State
  const [scannedDocs, setScannedDocs] = useState([
    { id: 'doc-01', type: 'Discharge Summary', file: 'sahya_discharge_2025.png', date: '14/06/2025', entities: 'Metformin 850mg BD, Amlodipine 5mg', confidence: '96%', quality: 'Optimal' },
    { id: 'doc-02', type: 'Prescription', file: 'opd_prescription_handwritten.png', date: '10/01/2025', entities: 'Metformin 500mg (Handwritten flag)', confidence: '84%', quality: 'Fair' },
    { id: 'doc-03', type: 'Laboratory Report', file: 'blood_report_metropolis.png', date: '14/06/2025', entities: 'HbA1c: 8.2%', confidence: '99%', quality: 'Optimal' }
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [scanFailed, setScanFailed] = useState(false);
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
    { id: 'hi', label: '🇮🇳 हिंदी', native: 'Hindi', sample: 'मुझे 3 हफ्ते से छाती में दर्द है' },
    { id: 'mr', label: 'मराठी', native: 'Marathi', sample: 'मला ३ आठवड्यांपासून छातीत दुखत आहे' },
    { id: 'gu', label: 'ગુજરાતી', native: 'Gujarati', sample: 'મને ૩ અઠવાડિયાથી છાતીમાં દુખાવો છે' },
    { id: 'kn', label: 'ಕನ್ನಡ', native: 'Kannada', sample: 'ನನಗೆ 3 ವಾರಗಳಿಂದ ಎದೆ ನೋವು ಇದೆ' },
    { id: 'ml', label: 'മലയാളം', native: 'Malayalam', sample: 'എനിക്ക് 3 ആഴ്ചയായി നെഞ്ചുവേദനയുണ്ട്' },
    { id: 'ta', label: 'தமிழ்', native: 'Tamil', sample: 'எனக்கு 3 வாரங்களாக நெஞ்சு வலி உள்ளது' },
    { id: 'te', label: 'తెలుగు', native: 'Telugu', sample: 'నాకు 3 వారాలుగా ఛాతీలో నొప్పుగా ఉంది' },
    { id: 'or', label: 'ଓଡ଼ିଆ', native: 'Odia', sample: 'ମୋର ୩ ସପ୍ତାହ ଧରି ଛାତିରେ ଯନ୍ତ୍ରଣା ହେଉଛି' },
    { id: 'bn', label: 'বাংলা', native: 'Bengali', sample: 'আমার ৩ সপ্তাহ ধরে বুকে ব্যথা করছে' },
    { id: 'en', label: 'English', native: 'English', sample: 'I have chest discomfort for 3 weeks' },
  ];

  const playAudioGuidance = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartVoice = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      setSttConfirmed(false);
      playAudioGuidance("Tell us what is troubling you. Speak naturally.");
      setTimeout(() => {
        setIsRecording(false);
      }, 4000);
    }
  };

  const handleAddScan = () => {
    setIsScanning(true);
    setScanFailed(false);
    setScanStepIndex(1);
    setTimeout(() => setScanStepIndex(2), 600);
    setTimeout(() => setScanStepIndex(3), 1200);
    setTimeout(() => {
      setScanStepIndex(4);
      setIsScanning(false);
      setScannedDocs([
        ...scannedDocs,
        { id: `doc-0${scannedDocs.length+1}`, type: 'Imaging Report', file: 'chest_xray_report.png', date: '20/01/2026', entities: 'Normal Cardiac Shadow, Clear Lung Fields', confidence: '97%', quality: 'Optimal' }
      ]);
    }, 1800);
  };

  const handleSendWhatsApp = () => {
    setWaSending(true);
    setTimeout(() => {
      setWaSending(false);
      setWaSentSuccess(true);
      setTimeout(() => setWaSentSuccess(false), 4000);
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6 font-sans">
      
      {/* Header Bar with Audio Instruction & Step Count */}
      <div className="bg-white p-4 md:p-5 rounded-3xl border border-slate-200 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-sky-100 text-sky-800 text-xs font-black px-3 py-1 rounded-full">
            Step {step} of 7
          </span>
          <span className="text-xs text-slate-500 font-bold hidden md:inline">
            OPD Token #A-42 (Rameshchandra Patil, 65M)
          </span>
        </div>

        {/* Persistent 🔊 Hear Instructions Button */}
        <button
          onClick={() => playAudioGuidance("Please press the large blue button to continue.")}
          className="bg-sky-50 hover:bg-sky-100 text-sky-800 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 border border-sky-200 transition-all shadow-sm active:scale-95 cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-sky-600 animate-bounce" />
          <span>🔊 Hear instructions</span>
        </button>
      </div>

      {/* STEP 1: PATIENT HOME SCREEN */}
      {step === 1 && (
        <div className="patient-card text-center space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">SwasthSetu</h2>
            <p className="text-slate-600 font-medium text-base">Your health story, ready for your doctor.</p>
          </div>

          {/* Primary Dominant Action */}
          <div className="py-2">
            <button
              onClick={() => { setStep(2); playAudioGuidance("Select your language"); }}
              className="patient-btn-primary w-full max-w-lg mx-auto text-2xl py-6"
            >
              <span>START YOUR VISIT</span>
              <ArrowRight className="w-8 h-8" />
            </button>
          </div>

          {/* Secondary Guided Continuation Modes */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">How would you like to continue?</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
              <div onClick={() => { setStep(2); }} className="patient-choice-card bg-slate-50 hover:border-sky-500">
                <div>
                  <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                    🎙️ Speak
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-normal">Tell us about your health in your own words.</p>
                </div>
              </div>

              <div onClick={() => { setStep(2); }} className="patient-choice-card bg-slate-50 hover:border-sky-500">
                <div>
                  <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                    👆 Tap
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-normal">Answer simple questions step by step.</p>
                </div>
              </div>

              <div onClick={() => { setStep(2); }} className="patient-choice-card bg-slate-50 hover:border-sky-500">
                <div>
                  <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                    📄 Add Reports
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-normal">Scan your paper medical documents.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: LANGUAGE SELECTION */}
      {step === 2 && (
        <div className="patient-card space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Choose Your Language / भाषा निवडा</h3>
            <p className="text-sm text-slate-600 font-medium">Select the language you speak naturally.</p>
          </div>

          {/* Native Script Large Touch Cards */}
          <div className="grid grid-cols-2 gap-3">
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setLanguage(l.id)}
                className={`patient-choice-card ${
                  language === l.id
                    ? 'border-sky-600 bg-sky-50 text-sky-950 font-black ring-2 ring-sky-300'
                    : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                <div>
                  <div className="font-black text-xl">{l.label}</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">{l.native}</div>
                </div>
                {language === l.id && <CheckCircle className="w-6 h-6 text-sky-600" />}
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-between items-center">
            <button onClick={() => setStep(1)} className="patient-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(3)} className="patient-btn-primary text-lg">
              Continue <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CONSENT SCREEN */}
      {step === 3 && (
        <div className="patient-card space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Before we begin</h3>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              We'll ask about your health and may scan your medical reports so we can prepare your information for the doctor.
            </p>
          </div>

          {/* 3 Simple Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-base font-black text-slate-900">🎙️ What we collect</div>
              <p className="text-slate-600 font-medium">Your symptoms, medical history, medications, allergies, and scanned paper reports.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-base font-black text-slate-900">📄 What we use</div>
              <p className="text-slate-600 font-medium">To prepare a clear clinical summary so your doctor can focus on treating you.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-base font-black text-slate-900">🔐 Who can access it</div>
              <p className="text-slate-600 font-medium">Only your treating doctor and authorized hospital staff. Your data is encrypted.</p>
            </div>
          </div>

          {/* Large Agreement Checkbox */}
          <label className="flex items-start gap-4 p-5 rounded-2xl border-2 border-slate-300 bg-slate-50 cursor-pointer hover:border-sky-600 transition-all">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(e) => setConsentGranted(e.target.checked)}
              className="w-7 h-7 mt-1 text-sky-600 rounded focus:ring-sky-500"
            />
            <span className="text-lg font-black text-slate-900">
              I understand and agree
            </span>
          </label>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              onClick={() => setShowLegalMore(!showLegalMore)}
              className="text-sky-700 font-bold hover:underline"
            >
              {showLegalMore ? "Hide legal details" : "Read more detailed terms"}
            </button>
            <span className="text-slate-400 font-medium">ABDM Sandbox Compliant</span>
          </div>

          {showLegalMore && (
            <div className="bg-slate-100 p-4 rounded-2xl text-[11px] text-slate-600 leading-relaxed font-mono">
              Your health data is processed in compliance with DISHA / ABDM guidelines under consent handle 91-8823-1049-2094. You can withdraw your consent at any point during your OPD visit.
            </div>
          )}

          <div className="flex justify-between items-center pt-4">
            <button onClick={() => setStep(2)} className="patient-btn-secondary text-base">Back</button>
            <button
              disabled={!consentGranted}
              onClick={() => setStep(4)}
              className={`patient-btn-primary text-lg ${!consentGranted ? 'bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed' : ''}`}
            >
              Continue <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: VOICE-FIRST PROBLEM INPUT */}
      {step === 4 && (
        <div className="patient-card text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Tell us what is troubling you</h3>
            <p className="text-sm text-slate-600 font-medium">Speak naturally. You don't need to use medical words.</p>
          </div>

          {/* Huge Recording Button */}
          <div className="py-4 flex flex-col items-center justify-center space-y-4">
            <button
              onClick={handleStartVoice}
              className={`w-40 h-40 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all transform active:scale-95 cursor-pointer ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse ring-8 ring-rose-200'
                  : 'bg-sky-600 hover:bg-sky-700 text-white ring-8 ring-sky-100'
              }`}
            >
              {isRecording ? <MicOff className="w-16 h-16" /> : <Mic className="w-16 h-16" />}
              <span className="text-xs font-black uppercase tracking-wider mt-2">
                {isRecording ? `Listening (${recordingSeconds}s)` : "Tap to Speak"}
              </span>
            </button>

            {isRecording ? (
              <div className="flex items-center gap-1.5 h-10">
                <div className="w-2 bg-rose-500 rounded-full waveform-bar"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.2s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.4s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.1s]"></div>
                <div className="w-2 bg-rose-500 rounded-full waveform-bar [animation-delay:0.3s]"></div>
              </div>
            ) : (
              <p className="text-xs font-bold text-slate-500">Tap mic button when you are ready</p>
            )}
          </div>

          {/* Recognized Text Display */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left space-y-2">
            <span className="text-xs font-black text-slate-500 uppercase">Recognized Speech:</span>
            <p className="text-base font-bold text-slate-900 italic bg-white p-4 rounded-xl border border-slate-200">
              "{speechTranscript}"
            </p>
          </div>

          {/* Confirmation Prompt */}
          <div className="bg-sky-50 p-5 rounded-2xl border border-sky-200 space-y-3">
            <h4 className="font-extrabold text-base text-sky-950">Did we get that right?</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                onClick={() => setSttConfirmed(true)}
                className={`p-4 rounded-xl font-black text-base flex items-center justify-center gap-2 ${
                  sttConfirmed ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-sky-500 text-sky-900 hover:bg-sky-100'
                }`}
              >
                <Check className="w-5 h-5" /> {sttConfirmed ? "Confirmed ✓" : "Yes, continue"}
              </button>
              <button
                onClick={handleStartVoice}
                className="p-4 bg-white border border-slate-300 rounded-xl font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Record again
              </button>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(3)} className="patient-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(5)} className="patient-btn-primary text-lg">
              Next Question <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: ONE QUESTION PER SCREEN ADAPTIVE QUESTION */}
      {step === 5 && (
        <div className="patient-card space-y-6">
          <div className="space-y-2">
            <span className="badge-info text-xs font-extrabold">Question 1 of 1</span>
            <h3 className="text-2xl font-black text-slate-900">When did the pain begin?</h3>
            <p className="text-sm text-slate-600 font-medium">Select one choice below, or say your answer.</p>
          </div>

          {/* Large Choice Cards */}
          <div className="space-y-3">
            {[
              { id: 'today', label: 'Today' },
              { id: 'days', label: 'A few days ago' },
              { id: 'weeks', label: 'A few weeks ago' },
              { id: 'month', label: 'More than a month ago' },
              { id: 'unsure', label: "I'm not sure" }
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setOnsetChoice(c.id)}
                className={`patient-choice-card w-full ${
                  onsetChoice === c.id
                    ? 'border-sky-600 bg-sky-50 text-sky-950 font-black ring-2 ring-sky-300'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                }`}
              >
                <span className="text-lg font-bold">{c.label}</span>
                {onsetChoice === c.id && <CheckCircle className="w-6 h-6 text-sky-600" />}
              </button>
            ))}
          </div>

          {/* Voice Answer Hybrid Option */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Prefer speaking?</span>
            <button onClick={handleStartVoice} className="bg-white border border-sky-500 text-sky-800 font-black px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm">
              <Mic className="w-4 h-4 text-sky-600" /> 🎙️ Say your answer
            </button>
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(4)} className="patient-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(6)} className="patient-btn-primary text-lg">
              Add Reports <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: MEDICAL DOCUMENT CAPTURE */}
      {step === 6 && (
        <div className="patient-card space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-slate-900">Add your medical reports</h3>
              <p className="text-sm text-slate-600 font-medium">You can add prescriptions, blood reports, discharge papers and other medical documents.</p>
            </div>
            <span className="badge-info font-bold text-xs">Page 1 of {scannedDocs.length}</span>
          </div>

          {/* Camera Scanner Viewfinder */}
          <div className="relative bg-slate-950 rounded-3xl h-64 flex flex-col items-center justify-center text-white overflow-hidden border-4 border-dashed border-sky-500 shadow-inner">
            {isScanning ? (
              <div className="flex flex-col items-center space-y-3 z-20">
                <Scan className="w-12 h-12 text-sky-400 animate-spin" />
                <div className="text-base font-extrabold text-white">Reading your documents</div>
                
                {/* Understandable Progress Stages */}
                <div className="text-xs space-y-1 text-slate-300 text-left bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                  <div className={scanStepIndex >= 1 ? "text-emerald-400 font-bold" : "text-slate-500"}>
                    {scanStepIndex >= 1 ? "✓ Document boundary detected" : "○ Boundary detection"}
                  </div>
                  <div className={scanStepIndex >= 2 ? "text-emerald-400 font-bold" : "text-slate-500"}>
                    {scanStepIndex >= 2 ? "✓ Text extracted" : "○ Extracting text"}
                  </div>
                  <div className={scanStepIndex >= 3 ? "text-emerald-400 font-bold" : "text-slate-500"}>
                    {scanStepIndex >= 3 ? "✓ Medical information identified" : "○ Identifying medical info"}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <Camera className="w-12 h-12 text-sky-400 mb-2 animate-bounce" />
                <div className="text-base font-extrabold text-white">Place document inside boundary</div>
                <div className="text-xs text-slate-400 mt-1">Alignment Guide Active • Lighting Optimal</div>
                <div className="absolute inset-6 border-2 border-sky-400/60 rounded-2xl pointer-events-none border-dashed"></div>
              </>
            )}
          </div>

          {/* Scan Action Controls */}
          <div className="flex justify-center gap-3">
            <button onClick={handleAddScan} disabled={isScanning} className="patient-btn-primary w-full md:w-auto text-lg py-4 px-8">
              <Camera className="w-6 h-6" /> Scan a document
            </button>
          </div>

          {/* List of Captured Documents */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Document captured ✓ ({scannedDocs.length})</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {scannedDocs.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{doc.type}</span>
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded">{doc.date}</span>
                  </div>
                  <p className="text-xs bg-white p-2.5 rounded-xl border border-slate-200 font-medium text-slate-800">{doc.entities}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(5)} className="patient-btn-secondary text-base">Back</button>
            <button onClick={() => setStep(7)} className="patient-btn-primary text-lg">
              Review History <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: REVIEW & COMPLETION */}
      {step === 7 && (
        <div className="patient-card space-y-6">
          <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-10 h-10 text-emerald-600 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-black text-emerald-950">You're all set ✓</h3>
                <p className="text-sm text-emerald-800 font-bold">Your information has been prepared for the doctor.</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowWhatsAppModal(true)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <PhoneCall className="w-4 h-4" /> WhatsApp Copy
              </button>
              
              <button
                onClick={() => setShowQrModal(true)}
                className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <QrCode className="w-4 h-4" /> OPD Receipt
              </button>
            </div>
          </div>

          {waSentSuccess && (
            <div className="bg-emerald-600 text-white p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between shadow-lg">
              <span>✅ WhatsApp summary sent to {mobileNumber}!</span>
              <X className="w-4 h-4 cursor-pointer" onClick={() => setWaSentSuccess(false)} />
            </div>
          )}

          {/* Simple Review Sections */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Your doctor will be able to see:</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-black text-slate-900 block text-sm">✓ Main Concern</span>
                <p className="text-slate-700 font-medium">Chest Discomfort (~3 weeks duration)</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-black text-slate-900 block text-sm">✓ Health Conditions</span>
                <p className="text-slate-700 font-medium">Type 2 Diabetes Mellitus, Essential Hypertension</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-black text-slate-900 block text-sm">✓ Medicines</span>
                <p className="text-slate-700 font-medium">Metformin 500mg/850mg, Amlodipine 5mg OD</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-black text-slate-900 block text-sm">✓ Medical Documents</span>
                <p className="text-slate-700 font-medium">3 paper reports attached & OCR extracted</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => alert("Your information has been sent to Doctor Room #4!")}
              className="patient-btn-primary text-xl py-5 px-10"
            >
              <span>I have reviewed my information — Proceed</span>
              <CheckCircle className="w-7 h-7" />
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp Dispatch Modal */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">WhatsApp Copy Dispatcher</h3>
              <button onClick={() => setShowWhatsAppModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Patient Mobile Number:</label>
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-slate-300 font-mono text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="bg-[#0b141a] p-4 rounded-2xl space-y-3 font-sans border border-slate-800">
              <div className="bg-[#005c4b] text-white p-3.5 rounded-2xl rounded-tr-none max-w-sm ml-auto space-y-2 text-xs">
                <div className="font-bold text-emerald-200 border-b border-emerald-600/60 pb-1">
                  🏥 SwasthSetu OPD Summary
                </div>
                <div className="space-y-1 text-[11px]">
                  <div>👤 <strong>Patient:</strong> Rameshchandra Patil</div>
                  <div>🎫 <strong>Token:</strong> A-42 (Cardiology - Room #4)</div>
                  <div>📋 <strong>Complaint:</strong> Chest Discomfort (~3 weeks)</div>
                  <div>💊 <strong>Meds:</strong> Metformin 500mg BD, Amlodipine 5mg</div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button onClick={() => setShowWhatsAppModal(false)} className="text-xs text-slate-500 font-bold">Cancel</button>
              <button
                onClick={handleSendWhatsApp}
                disabled={waSending}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-5 py-2.5 rounded-xl"
              >
                {waSending ? "Sending..." : "Send to WhatsApp Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Token Receipt Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-sm w-full rounded-3xl p-6 text-center space-y-4 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center mx-auto font-black text-xl">
              A-42
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-lg">Token Number: A-42</h3>
              <p className="text-xs text-slate-500 font-medium">Cardiology OPD • Room #4</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-center">
              <div className="w-36 h-36 border-4 border-slate-900 p-2 rounded-xl flex items-center justify-center bg-white">
                <QrCode className="w-28 h-28 text-slate-900" />
              </div>
            </div>

            <button onClick={() => setShowQrModal(false)} className="bg-slate-900 text-white font-bold px-6 py-2.5 rounded-xl text-xs w-full">
              Close Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
