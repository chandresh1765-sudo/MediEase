import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, PrescribedMedicine } from '../../types';
import {
  Stethoscope,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  FileText,
  Plus,
  Trash2,
  Video,
  Building2,
  ShieldCheck,
  AlertCircle,
  X,
  Phone,
  Sparkles,
  HeartPulse,
  Zap,
  Droplet
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TelemedicineRoomModal } from '../consultation/TelemedicineRoomModal';

export const DoctorDashboard: React.FC = () => {
  const {
    currentUser,
    doctors,
    appointments,
    urgentDispatches,
    updateAppointmentStatus,
    issueDoctorPrescription,
    showToast
  } = useApp();

  const doctorProfile = doctors.find((d) => d.id === 'doc-1') || doctors[0];

  // Appointments for this doctor
  const docAppointments = appointments.filter(
    (a) => a.doctorId === doctorProfile.id || a.doctorName.includes(doctorProfile.name)
  );

  // Active consultation / prescription modal state
  const [activeAppointment, setActiveAppointment] = useState<Appointment | null>(null);
  const [activeTelemedApt, setActiveTelemedApt] = useState<Appointment | null>(null);

  // Prescription creation form state
  const [diagnosis, setDiagnosis] = useState('Acute Broncho-Pharyngeal Infection (URTI) with mild dehydration');
  const [bloodPressure, setBloodPressure] = useState('118/76 mmHg');
  const [temperature, setTemperature] = useState('100.4 °F');
  const [pulseRate, setPulseRate] = useState('84 bpm');
  const [spo2, setSpo2] = useState('98%');
  const [adviceAndDiet, setAdviceAndDiet] = useState(
    'Steam inhalation twice daily. Drink lukewarm water and ORS. Avoid cold refrigerated drinks. Return for review if fever persists beyond 3 days.'
  );
  const [followUpDate, setFollowUpDate] = useState('2026-11-06');

  const [medicinesList, setMedicinesList] = useState<PrescribedMedicine[]>([
    {
      medicineName: 'Augmentin 625 Duo',
      genericName: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
      dosage: '625 mg',
      frequency: '1-0-1 (Twice daily after food)',
      duration: '5 Days',
      specialInstructions: 'Complete full course. Do not stop midway.'
    },
    {
      medicineName: 'Dolo 650 Tablet',
      genericName: 'Paracetamol 650mg',
      dosage: '650 mg',
      frequency: 'SOS (When Temp > 100°F)',
      duration: '3 Days',
      specialInstructions: 'Take after eating food. Max 3 tablets/day.'
    },
    {
      medicineName: 'Montair LC Tablet',
      genericName: 'Montelukast (10mg) + Levocetirizine (5mg)',
      dosage: '10mg + 5mg',
      frequency: '0-0-1 (At bedtime)',
      duration: '5 Days',
      specialInstructions: 'For night-time coughing relief.'
    },
    {
      medicineName: 'ORS Electrolyte Sachet',
      genericName: 'Oral Rehydration Salts IP',
      dosage: '1 Sachet in 1 Litre water',
      frequency: 'Sip throughout the day',
      duration: '3 Days',
      specialInstructions: 'Maintain hydration.'
    }
  ]);

  const addMedicineRow = () => {
    setMedicinesList([
      ...medicinesList,
      {
        medicineName: 'Pantocid 40 Tablet',
        genericName: 'Pantoprazole 40mg',
        dosage: '40 mg',
        frequency: '1-0-0 (Before breakfast)',
        duration: '5 Days',
        specialInstructions: 'Gastric protection'
      }
    ]);
  };

  const removeMedicineRow = (index: number) => {
    setMedicinesList(medicinesList.filter((_, i) => i !== index));
  };

  const updateMedicineRow = (index: number, field: keyof PrescribedMedicine, value: string) => {
    setMedicinesList(
      medicinesList.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const handleCompleteAndIssueRx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAppointment) return;

    // Issue the prescription
    const newRx = issueDoctorPrescription({
      patientId: activeAppointment.patientId,
      patientName: activeAppointment.patientName,
      patientAge: 26,
      patientGender: 'Female',
      doctorId: doctorProfile.id,
      doctorName: doctorProfile.name,
      doctorQualification: doctorProfile.qualification,
      doctorRegistrationNumber: doctorProfile.councilRegistrationNumber,
      clinicHospitalName: doctorProfile.hospitalAffiliation,
      date: new Date().toISOString().split('T')[0],
      diagnosis,
      vitals: {
        bloodPressure,
        temperature,
        pulseRate,
        spo2
      },
      medicines: medicinesList,
      adviceAndDiet,
      followUpDate
    });

    // Mark appointment as completed
    updateAppointmentStatus(
      activeAppointment.id,
      'completed',
      `Consultation completed. Issued Prescription ${newRx.prescriptionNumber}.`,
      newRx.id
    );

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });

    setActiveAppointment(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Doctor Profile Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={doctorProfile.avatar}
            alt={doctorProfile.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-400 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                Authorized Medical Practitioner
              </span>
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified by MP Medical Council
              </span>
            </div>
            <h1 className="text-2xl font-black">{doctorProfile.name}</h1>
            <p className="text-xs text-slate-300 font-medium">
              {doctorProfile.qualification} • {doctorProfile.specialty}
            </p>
            <p className="text-[11px] text-slate-400 font-mono">
              Registration Number: {doctorProfile.councilRegistrationNumber} ({doctorProfile.registrationAuthority})
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 text-xs">
            <div className="text-slate-400">Affiliation</div>
            <div className="font-bold text-teal-300">{doctorProfile.hospitalAffiliation}</div>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 text-xs">
            <div className="text-slate-400">Total Consultations</div>
            <div className="font-bold text-teal-300">{docAppointments.length} Active</div>
          </div>
        </div>
      </div>

      {/* Priority 1-Click Serious Disease Alerts */}
      {urgentDispatches.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-rose-600 animate-pulse" />
              <h2 className="text-base font-extrabold text-rose-950">
                1-Click Priority Care Queue ({urgentDispatches.length})
              </h2>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
              Saved History Auto-Attached
            </span>
          </div>

          <div className="space-y-3">
            {urgentDispatches.map((disp) => {
              const linkedApt = appointments.find((a) => a.id === disp.appointmentId);
              return (
                <div
                  key={disp.id}
                  className="bg-white rounded-xl border border-rose-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                        {disp.requestCode}
                      </span>
                      <span className="font-bold text-sm text-slate-900">{disp.patientName}</span>
                      <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Droplet className="w-3 h-3" /> {disp.bloodGroup}
                      </span>
                      <span className="text-[10px] font-bold uppercase bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                        Assigned: {disp.matchedDoctorName}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-rose-900">
                      {disp.conditionName} ({disp.severity})
                    </p>
                    <p className="text-[11px] text-slate-600">
                      <strong>Allergies:</strong> {disp.allergies.join(', ')} • <strong>Vitals:</strong> {disp.lastVitalsSummary}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      <strong>Address:</strong> {disp.address} • <strong>Phone:</strong> {disp.patientPhone}
                    </p>
                  </div>

                  {linkedApt && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={() => setActiveTelemedApt(linkedApt)}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Urgent Video
                      </button>
                      <button
                        onClick={() => setActiveAppointment(linkedApt)}
                        className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Issue Rx Now
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Appointment Requests & Queue */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-700" />
              Patient Consultation Requests & Today's Schedule
            </h2>
            <p className="text-xs text-slate-500">
              Review patient complaints, initiate telemedicine, and generate digital prescriptions into their vault.
            </p>
          </div>
        </div>

        {docAppointments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            No patient appointments scheduled.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {docAppointments.map((apt) => {
              const isCompleted = apt.status === 'completed';

              return (
                <div
                  key={apt.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-slate-900">{apt.patientName}</h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isCompleted
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-teal-100 text-teal-800'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Phone: <strong>{apt.patientPhone}</strong> • Date: <strong>{apt.appointmentDate}</strong> at <strong>{apt.appointmentTime}</strong>
                      </p>
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700 max-w-xl">
                        <span className="font-bold text-slate-900">Chief Complaint:</span> {apt.reasonForVisit}
                      </div>
                      {apt.symptomsSummary && (
                        <p className="text-[11px] text-teal-800 font-medium">
                          AI Assessment Profile: {apt.symptomsSummary}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 self-end md:self-auto">
                    <button
                      onClick={() => setActiveTelemedApt(apt)}
                      className="px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Video className="w-3.5 h-3.5 text-teal-700" />
                      Video Session
                    </button>

                    <button
                      onClick={() => setActiveAppointment(apt)}
                      className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {isCompleted ? 'Re-Issue / Edit Prescription' : 'Start Clinical Consultation'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Clinical Consultation & Prescription Creator Modal */}
      {activeAppointment && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-teal-300 uppercase tracking-wider font-bold">
                  Doctor Clinical Consultation & Prescription Interface
                </span>
                <h3 className="font-bold text-base">
                  Consultation for: {activeAppointment.patientName}
                </h3>
              </div>
              <button
                onClick={() => setActiveAppointment(null)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCompleteAndIssueRx} className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
              {/* Patient Chief Complaint Reminder */}
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 space-y-1">
                <span className="font-bold block">Patient Reported Reason for Visit:</span>
                <p>{activeAppointment.reasonForVisit}</p>
              </div>

              {/* Patient Vitals Recording */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide">
                  1. Clinical Examination Vitals
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Blood Pressure</label>
                    <input
                      type="text"
                      value={bloodPressure}
                      onChange={(e) => setBloodPressure(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:border-teal-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Temperature</label>
                    <input
                      type="text"
                      value={temperature}
                      onChange={(e) => setTemperature(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:border-teal-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Pulse Rate</label>
                    <input
                      type="text"
                      value={pulseRate}
                      onChange={(e) => setPulseRate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:border-teal-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">SpO2 Oxygen</label>
                    <input
                      type="text"
                      value={spo2}
                      onChange={(e) => setSpo2(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:border-teal-600 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Clinical Diagnosis */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide">
                  2. Clinical Diagnosis
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 focus:border-teal-600 outline-none"
                  required
                />
              </div>

              {/* Medicines Prescription Builder */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide">
                    3. Prescribe Medications ({medicinesList.length})
                  </label>
                  <button
                    type="button"
                    onClick={addMedicineRow}
                    className="text-xs text-teal-700 font-bold hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Another Medication
                  </button>
                </div>

                <div className="space-y-3">
                  {medicinesList.map((med, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 relative"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-800 text-[11px]">
                          Medication #{idx + 1}
                        </span>
                        {medicinesList.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMedicineRow(idx)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block">Brand Name</label>
                          <input
                            type="text"
                            value={med.medicineName}
                            onChange={(e) => updateMedicineRow(idx, 'medicineName', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-medium focus:border-teal-600 outline-none"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block">Generic Formula</label>
                          <input
                            type="text"
                            value={med.genericName}
                            onChange={(e) => updateMedicineRow(idx, 'genericName', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-600 focus:border-teal-600 outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block">Dosage</label>
                          <input
                            type="text"
                            value={med.dosage}
                            onChange={(e) => updateMedicineRow(idx, 'dosage', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block">Frequency</label>
                          <input
                            type="text"
                            value={med.frequency}
                            onChange={(e) => updateMedicineRow(idx, 'frequency', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500 font-semibold block">Duration</label>
                          <input
                            type="text"
                            value={med.duration}
                            onChange={(e) => updateMedicineRow(idx, 'duration', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-500 font-semibold block">Patient Instructions</label>
                        <input
                          type="text"
                          value={med.specialInstructions}
                          onChange={(e) => updateMedicineRow(idx, 'specialInstructions', e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advice & Diet */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wide">
                  4. Patient Advice & Follow-Up
                </label>
                <textarea
                  rows={2}
                  value={adviceAndDiet}
                  onChange={(e) => setAdviceAndDiet(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              {/* Submit / Issue Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Complete Consultation & Issue Digital Prescription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Telemedicine Demonstration Modal */}
      {activeTelemedApt && (
        <TelemedicineRoomModal
          appointment={activeTelemedApt}
          onClose={() => setActiveTelemedApt(null)}
        />
      )}
    </div>
  );
};
