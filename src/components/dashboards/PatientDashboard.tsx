import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, Prescription } from '../../types';
import {
  User,
  Activity,
  Stethoscope,
  Pill,
  FileText,
  Baby,
  PhoneCall,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Video,
  MapPin,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  Sparkles,
  Zap,
  HeartPulse,
  Droplet
} from 'lucide-react';
import { TelemedicineRoomModal } from '../consultation/TelemedicineRoomModal';

interface PatientDashboardProps {
  onNavigate: (page: string) => void;
  onOrderMedicinesFromPrescription: (prescription: Prescription) => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  onNavigate,
  onOrderMedicinesFromPrescription
}) => {
  const {
    currentUser,
    selectedLocation,
    setSelectedLocation,
    appointments,
    prescriptions,
    orders,
    maternalRecord,
    healthAlerts,
    patientMedicalHistory,
    setActiveSeriousCondition,
    triggerOneClickUrgentCare
  } = useApp();

  const [activeTelemedApt, setActiveTelemedApt] = useState<Appointment | null>(null);

  const userAppointments = appointments.filter((a) => a.patientId === currentUser.id);
  const userPrescriptions = prescriptions.filter((p) => p.patientId === currentUser.id);
  const userOrders = orders.filter((o) => o.patientId === currentUser.id);
  const activeSeriousCondition =
    patientMedicalHistory.seriousConditions.find(
      (c) => c.id === patientMedicalHistory.activeConditionId
    ) || patientMedicalHistory.seriousConditions[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-400 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                Patient Portal
              </span>
              <span className="text-xs text-teal-300">Verified Patient Account</span>
            </div>
            <h1 className="text-2xl font-black">Welcome, {currentUser.name}</h1>
            <p className="text-xs text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              <span>Location: <strong>{currentUser.location.area}, {currentUser.location.city}</strong></span>
            </p>
          </div>
        </div>

        {/* Quick Actions in Hero */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => triggerOneClickUrgentCare()}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <Zap className="w-4 h-4 text-amber-200 animate-pulse" />
            1-Click Serious Care
          </button>
          <button
            onClick={() => onNavigate('assessment')}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <Activity className="w-4 h-4" />
            Assess Symptoms
          </button>
          <button
            onClick={() => onNavigate('providers')}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 flex items-center gap-2 transition-all"
          >
            <Stethoscope className="w-4 h-4 text-teal-300" />
            Book Doctor
          </button>
        </div>
      </div>

      {/* Saved Serious Condition History & 1-Click Instant Care Panel */}
      <div className="bg-gradient-to-r from-rose-50 via-white to-teal-50/70 border-2 border-rose-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider">
                <HeartPulse className="w-3 h-3 animate-pulse" />
                Saved Medical History Ready
              </span>
              <span className="text-[11px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Droplet className="w-3 h-3" /> {patientMedicalHistory.bloodGroup}
              </span>
              <span className="text-[11px] text-slate-600 font-medium">
                Allergies: <strong>{patientMedicalHistory.allergies[0]}</strong>
              </span>
            </div>
            <h2 className="text-base font-extrabold text-slate-900">
              {activeSeriousCondition.conditionName}
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
              {activeSeriousCondition.clinicalSummary}
            </p>
          </div>

          <button
            onClick={() => triggerOneClickUrgentCare()}
            className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/20 shrink-0 transition-all hover:scale-[1.02]"
          >
            <Zap className="w-4 h-4 text-amber-200" />
            <span>Get Valid Consult / Medical Care (1 Click)</span>
          </button>
        </div>

        <div className="pt-3 border-t border-rose-200/60 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            Conditions on file:
          </span>
          {patientMedicalHistory.seriousConditions.map((cond) => {
            const isSelected = cond.id === activeSeriousCondition.id;
            return (
              <button
                key={cond.id}
                onClick={() => setActiveSeriousCondition(cond.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-teal-600'
                }`}
              >
                {cond.conditionName.split('(')[0].trim()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Public Health Alert Notice if available */}
      {healthAlerts.length > 0 && healthAlerts[0].active && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold text-amber-950">Local Health Advisory: {healthAlerts[0].title}</span>
              <p className="text-amber-800 text-[11px] mt-0.5">{healthAlerts[0].message}</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('emergency')}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs shrink-0"
          >
            View Advisory
          </button>
        </div>
      )}

      {/* Quick Access Action Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          onClick={() => onNavigate('assessment')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">AI Assessment</div>
            <div className="text-[10px] text-slate-500">Triage Symptoms</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('providers')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">Find Doctor</div>
            <div className="text-[10px] text-slate-500">Verified Network</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('medicines')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
            <Pill className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">Medicines</div>
            <div className="text-[10px] text-slate-500">Check Stock</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('prescriptions')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">My Prescriptions</div>
            <div className="text-[10px] text-slate-500">Vault & OCR</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('maternal-child')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
            <Baby className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">Mother & Child</div>
            <div className="text-[10px] text-slate-500">ANC & Vaccines</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('emergency')}
          className="p-4 rounded-2xl bg-rose-50 border border-rose-200 hover:border-rose-500 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
        >
          <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-2">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-rose-950">Emergency 108</div>
            <div className="text-[10px] text-rose-700">Trauma Assistance</div>
          </div>
        </button>
      </div>

      {/* Main Content Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Upcoming Consultations & Active Orders (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section: Upcoming Appointments */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-700" />
                Upcoming Medical Consultations ({userAppointments.length})
              </h2>
              <button
                onClick={() => onNavigate('providers')}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Book Another Doctor →
              </button>
            </div>

            {userAppointments.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                No active appointments booked yet.
              </div>
            ) : (
              <div className="space-y-3">
                {userAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-teal-500 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <Stethoscope className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900">{apt.doctorName}</h4>
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-xs text-teal-800 font-medium">{apt.doctorSpecialty}</p>
                        <p className="text-[11px] text-slate-500">{apt.hospitalName}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-600 mt-2 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-teal-600" />
                            {apt.appointmentDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-teal-600" />
                            {apt.appointmentTime}
                          </span>
                          <span className="capitalize text-slate-500">({apt.consultationMode.replace('_', ' ')})</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => setActiveTelemedApt(apt)}
                        className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Enter Session
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Prescriptions in Vault */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-700" />
                Recent Prescriptions in Vault ({userPrescriptions.length})
              </h2>
              <button
                onClick={() => onNavigate('prescriptions')}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Open Vault →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userPrescriptions.slice(0, 2).map((rx) => (
                <div
                  key={rx.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      {rx.prescriptionNumber}
                    </span>
                    <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{rx.doctorName}</h4>
                    <p className="text-xs text-slate-500">{rx.clinicHospitalName}</p>
                    <p className="text-xs text-slate-700 font-semibold mt-1">Diagnosis: {rx.diagnosis}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{rx.medicines.length} Medicines</span>
                    <button
                      onClick={() => onOrderMedicinesFromPrescription(rx)}
                      className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1"
                    >
                      <Pill className="w-3.5 h-3.5" />
                      Order Medicines →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Active Medicine Orders */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Pill className="w-5 h-5 text-teal-700" />
                Active Medicine Orders ({userOrders.length})
              </h2>
              <button
                onClick={() => onNavigate('medicines')}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Track Orders →
              </button>
            </div>

            {userOrders.slice(0, 2).map((ord) => (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{ord.orderNumber}</span>
                    <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      {ord.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{ord.pharmacyName} • ₹{ord.totalAmount.toFixed(2)}</p>
                  <p className="text-[11px] text-teal-700 font-medium">{ord.pharmacyNotes || 'Order verified'}</p>
                </div>
                <button
                  onClick={() => onNavigate('medicines')}
                  className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-50 self-end sm:self-auto"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Maternal & Child Widget + Quick Links (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Maternal Care Mini Widget */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Baby className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-sm text-slate-900">Maternal & Child Tracker</h3>
              </div>
              <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                {maternalRecord.gestationalAgeWeeks} Wks
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Expectant Mother:</span>
                <span className="font-bold text-slate-900">{maternalRecord.motherName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Expected Delivery:</span>
                <span className="font-semibold text-slate-800">{maternalRecord.eddDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned ASHA:</span>
                <span className="font-semibold text-teal-700">{maternalRecord.assignedAshaWorker.name}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('maternal-child')}
              className="w-full py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              Open Maternal & Child Care Portal <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Patient Support & Emergency Card */}
          <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-2xl p-6 border border-teal-800/60 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-300">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>24x7 Citizen Health Support</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Need assistance with doctor appointments, prescription verification, or local pharmacy stock? Contact our 24x7 helpline.
            </p>
            <button
              onClick={() => onNavigate('emergency')}
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Emergency Support & Helpline 108
            </button>
          </div>
        </div>
      </div>

      {/* Telemedicine Room Demonstration Modal */}
      {activeTelemedApt && (
        <TelemedicineRoomModal
          appointment={activeTelemedApt}
          onClose={() => setActiveTelemedApt(null)}
        />
      )}
    </div>
  );
};
