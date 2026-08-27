import React, { useState } from 'react';
import SihDemoBar from './components/Demo/SihDemoBar.jsx';
import NavigationHeader from './components/NavigationHeader.jsx';
import PatientKiosk from './components/PatientKiosk/PatientKiosk.jsx';
import DoctorDashboard from './components/DoctorDashboard/DoctorDashboard.jsx';
import StaffNurseView from './components/StaffView/StaffNurseView.jsx';
import AdminAnalyticsView from './components/AdminView/AdminAnalyticsView.jsx';
import ResearchBenchmarkView from './components/ResearchView/ResearchBenchmarkView.jsx';

export default function App() {
  const [role, setRole] = useState('patient');
  const [activeScene, setActiveScene] = useState(1);

  const handleResetDemo = async () => {
    try {
      await fetch('/api/demo/reset', { method: 'POST' });
      setActiveScene(1);
      setRole('patient');
      alert("SIH Demo data reset to Patient A initial state!");
    } catch (err) {
      console.log("Local reset executed");
      setActiveScene(1);
      setRole('patient');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* 3-Minute SIH Demo Presentation Overlay Bar */}
      <SihDemoBar
        activeScene={activeScene}
        setActiveScene={setActiveScene}
        onReset={handleResetDemo}
        currentRole={role}
        setRole={setRole}
      />

      {/* Main Navigation Header */}
      <NavigationHeader currentRole={role} setRole={setRole} />

      {/* Dynamic View Rendering based on active role */}
      <main className="flex-1 py-4">
        {role === 'patient' && <PatientKiosk activeScene={activeScene} />}
        {role === 'doctor' && <DoctorDashboard activeScene={activeScene} />}
        {role === 'nurse' && <StaffNurseView />}
        {role === 'admin' && <AdminAnalyticsView />}
        {role === 'research' && <ResearchBenchmarkView />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 px-6 border-t border-slate-800 text-center space-y-1">
        <div className="font-bold text-slate-200">ClinSetu — SIH 2026 Healthcare Solution</div>
        <div>Connecting every patient story to better clinical care.</div>
        <div className="text-[10px] text-slate-500">
          AI-generated documentation. Clinician verification required before HIS integration. Mock HIS (FHIR R4) & ABDM Sandbox.
        </div>
      </footer>
    </div>
  );
}
