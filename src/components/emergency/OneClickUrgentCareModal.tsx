import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TelemedicineRoomModal } from '../consultation/TelemedicineRoomModal';
import {
  HeartPulse,
  ShieldCheck,
  Video,
  Ambulance,
  Stethoscope,
  FileText,
  AlertTriangle,
  MapPin,
  Phone,
  User,
  CheckCircle2,
  X,
  Activity,
  Droplet,
  Pill,
  Clock
} from 'lucide-react';

export const OneClickUrgentCareModal: React.FC = () => {
  const {
    showOneClickCareModal,
    setShowOneClickCareModal,
    activeUrgentDispatch,
    patientMedicalHistory,
    doctors,
    appointments,
    switchUrgentCareCondition,
    upgradeDispatchServiceMode
  } = useApp();

  const [showLiveVideoRoom, setShowLiveVideoRoom] = useState(false);

  if (!showOneClickCareModal || !activeUrgentDispatch) return null;

  const activeCondition =
    patientMedicalHistory.seriousConditions.find((c) => c.id === activeUrgentDispatch.conditionId) ||
    patientMedicalHistory.seriousConditions[0];

  const matchedDoctor =
    doctors.find((d) => d.id === activeUrgentDispatch.matchedDoctorId) || doctors[0];

  const linkedAppointment = appointments.find((a) => a.id === activeUrgentDispatch.appointmentId);

  if (showLiveVideoRoom && linkedAppointment) {
    return (
      <TelemedicineRoomModal
        appointment={linkedAppointment}
        onClose={() => setShowLiveVideoRoom(false)}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Urgent Header Banner */}
        <div className="bg-gradient-to-r from-rose-700 via-rose-800 to-slate-900 text-white p-5 sm:p-6 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 relative">
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-80"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
              <HeartPulse className="w-7 h-7 text-rose-100 animate-pulse" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/25 text-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-400/40">
                  1-Click Priority Care Activated
                </span>
                <span className="font-mono text-xs text-rose-200 font-semibold">
                  Ref: {activeUrgentDispatch.requestCode}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-1">
                Valid Medical Care Dispatched From Saved History
              </h2>
              <p className="text-xs text-rose-100/90 mt-0.5">
                Zero forms required — your old medical records, allergies, vitals, and prescriptions have been shared with the doctor & hospital.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowOneClickCareModal(false)}
            className="text-rose-200 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close priority care modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Live Status & One-Click Service Escalation Controls */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-sm font-bold text-slate-900">
                  Current Status:{' '}
                  <span className="text-teal-700 uppercase">
                    {activeUrgentDispatch.status.replace(/_/g, ' ')}
                  </span>
                </span>
              </div>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-600" />
                Initiated: {activeUrgentDispatch.createdAt}
              </span>
            </div>

            {/* 3 Immediate Service Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setShowLiveVideoRoom(true)}
                className="p-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-teal-700/20 transition-all"
              >
                <Video className="w-4 h-4 text-teal-200" />
                <span>Join Live Video Consult Now</span>
              </button>

              <button
                onClick={() =>
                  upgradeDispatchServiceMode(activeUrgentDispatch.id, 'ambulance_dispatch')
                }
                className={`p-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                  activeUrgentDispatch.serviceMode === 'ambulance_dispatch'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                    : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-300'
                }`}
              >
                <Ambulance className="w-4 h-4" />
                <span>
                  {activeUrgentDispatch.serviceMode === 'ambulance_dispatch'
                    ? '108 Ambulance Dispatched ✓'
                    : 'Dispatch 108 Ambulance'}
                </span>
              </button>

              <button
                onClick={() =>
                  upgradeDispatchServiceMode(activeUrgentDispatch.id, 'home_paramedic')
                }
                className={`p-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                  activeUrgentDispatch.serviceMode === 'home_paramedic'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                }`}
              >
                <Stethoscope className="w-4 h-4 text-teal-700" />
                <span>
                  {activeUrgentDispatch.serviceMode === 'home_paramedic'
                    ? 'Home Medical Team En Route ✓'
                    : 'Request Home Medical Visit'}
                </span>
              </button>
            </div>
          </div>

          {/* Assigned Verified Specialist & Emergency Hospital */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Specialist Card */}
            <div className="bg-white rounded-2xl border-2 border-teal-600/30 p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  Assigned Verified Specialist
                </span>
                <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Council Verified
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={matchedDoctor.avatar}
                  alt={matchedDoctor.name}
                  className="w-12 h-12 rounded-xl object-cover border border-teal-200 shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    {activeUrgentDispatch.matchedDoctorName}
                  </h4>
                  <p className="text-xs text-teal-700 font-medium">
                    {activeUrgentDispatch.matchedDoctorSpecialty}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">
                    Reg: {activeUrgentDispatch.doctorRegistrationNumber}
                  </p>
                </div>
              </div>

              <div className="text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-700">
                <strong>Consultation Status:</strong> Confirmed Immediate Priority Slot • Ready in Tele-Consult Room
              </div>
            </div>

            {/* Hospital & Patient Address */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  Linked Emergency Facility
                </span>
                <a
                  href="tel:108"
                  className="text-xs font-bold text-rose-700 hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> Call 108 Direct
                </a>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  {activeUrgentDispatch.hospitalName}
                </h4>
                <p className="text-xs text-slate-600 mt-1 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Patient Pickup / Home Address:</strong> {activeUrgentDispatch.address}
                  </span>
                </p>
                <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>
                    <strong>Emergency Contact:</strong> {patientMedicalHistory.emergencyContact.name} ({patientMedicalHistory.emergencyContact.relation}) • {patientMedicalHistory.emergencyContact.phone}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Saved Old Medical History Auto-Attached */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-400" />
                <h3 className="font-bold text-sm">
                  Auto-Attached Medical History ({activeUrgentDispatch.patientName})
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Droplet className="w-3 h-3" />
                  {activeUrgentDispatch.bloodGroup}
                </span>
                <span className="bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">
                  Age {patientMedicalHistory.age} • {patientMedicalHistory.gender}
                </span>
              </div>
            </div>

            {/* Active Serious Disease Details */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-300">
                  {activeCondition.conditionName}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-600 text-white">
                  {activeCondition.severity}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeCondition.clinicalSummary}
              </p>
              <div className="p-2.5 rounded-lg bg-amber-950/60 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Emergency Care Protocol:</strong> {activeCondition.warningProtocol}
                </span>
              </div>
            </div>

            {/* Vitals, Allergies, Current Meds Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 space-y-1">
                <div className="text-[10px] font-bold uppercase text-rose-400 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Known Allergies
                </div>
                <ul className="space-y-1 text-slate-200">
                  {activeUrgentDispatch.allergies.map((a, idx) => (
                    <li key={idx}>• {a}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 space-y-1">
                <div className="text-[10px] font-bold uppercase text-teal-400 flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Last Recorded Vitals
                </div>
                <p className="text-slate-200 leading-relaxed">{activeUrgentDispatch.lastVitalsSummary}</p>
                <p className="text-[10px] text-slate-400">{patientMedicalHistory.lastVitals.recordedAt}</p>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80 space-y-1">
                <div className="text-[10px] font-bold uppercase text-cyan-400 flex items-center gap-1">
                  <Pill className="w-3 h-3" /> Current Meds & Rx
                </div>
                <p className="text-slate-200">{activeCondition.currentMedications.join(', ')}</p>
                <p className="text-[10px] text-teal-300 font-mono mt-1">
                  Vault Rx: {activeUrgentDispatch.attachedPrescriptionNumbers.join(', ') || 'On file'}
                </p>
              </div>
            </div>

            {/* Quick Condition Selector from Old Records (1-Click Re-Route) */}
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="text-[11px] font-semibold text-slate-400">
                Other Serious Conditions in Saved History (1-Click Switch Specialist):
              </div>
              <div className="flex flex-wrap gap-2">
                {patientMedicalHistory.seriousConditions.map((cond) => {
                  const isCurrent = cond.id === activeUrgentDispatch.conditionId;
                  return (
                    <button
                      key={cond.id}
                      onClick={() => {
                        if (!isCurrent) {
                          switchUrgentCareCondition(activeUrgentDispatch.id, cond.id);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all border ${
                        isCurrent
                          ? 'bg-teal-600 text-white border-teal-500'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      {cond.conditionName.split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
