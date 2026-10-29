import React, { useState } from 'react';
import { Doctor } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  X,
  Calendar,
  Clock,
  Video,
  Phone,
  User,
  CheckCircle2,
  Stethoscope,
  Building2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ConsultationBookingModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  prefillReason?: string;
  onSuccess: (appointmentId: string) => void;
}

export const ConsultationBookingModal: React.FC<ConsultationBookingModalProps> = ({
  doctor,
  onClose,
  prefillReason = '',
  onSuccess
}) => {
  const { currentUser, createAppointment } = useApp();

  const [consultationMode, setConsultationMode] = useState<'in_person' | 'video' | 'audio'>('in_person');
  const [selectedDate, setSelectedDate] = useState<string>('2026-10-30');
  const [selectedTime, setSelectedTime] = useState<string>('11:00 AM');
  const [patientName, setPatientName] = useState<string>(currentUser.name);
  const [patientPhone, setPatientPhone] = useState<string>(currentUser.phone);
  const [reasonForVisit, setReasonForVisit] = useState<string>(
    prefillReason || 'Persistent fever and cough for three days. Seeking medical evaluation.'
  );

  if (!doctor) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const created = createAppointment({
      patientId: currentUser.id,
      patientName,
      patientPhone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      hospitalName: doctor.hospitalAffiliation,
      appointmentDate: selectedDate,
      appointmentTime: selectedTime,
      consultationMode,
      reasonForVisit,
      symptomsSummary: prefillReason || 'General clinical consultation'
    });

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    onSuccess(created.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-teal-900 text-white p-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="w-12 h-12 rounded-xl object-cover border-2 border-teal-400"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-base text-white">{doctor.name}</h3>
                <CheckCircle2 className="w-4 h-4 text-teal-300" />
              </div>
              <p className="text-xs text-teal-200">{doctor.specialty}</p>
              <p className="text-[11px] text-teal-300/80">{doctor.hospitalAffiliation}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-teal-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          {/* Consultation Mode Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
              1. Choose Consultation Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setConsultationMode('in_person')}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                  consultationMode === 'in_person'
                    ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Building2 className="w-4 h-4 text-teal-700" />
                <span className="text-xs">In-Person Visit</span>
              </button>

              <button
                type="button"
                onClick={() => setConsultationMode('video')}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                  consultationMode === 'video'
                    ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Video className="w-4 h-4 text-teal-700" />
                <span className="text-xs">Video Demo</span>
              </button>

              <button
                type="button"
                onClick={() => setConsultationMode('audio')}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                  consultationMode === 'audio'
                    ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Phone className="w-4 h-4 text-teal-700" />
                <span className="text-xs">Audio Call</span>
              </button>
            </div>
          </div>

          {/* Date & Slot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Date of Visit
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-teal-600 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Available Time Slot
              </label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-teal-600 outline-none bg-white"
              >
                {doctor.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Patient Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Patient Name
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-teal-600 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mobile Number
              </label>
              <input
                type="text"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-teal-600 outline-none"
                required
              />
            </div>
          </div>

          {/* Reason for consultation */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Reason for Consultation / Chief Complaint
            </label>
            <textarea
              rows={3}
              value={reasonForVisit}
              onChange={(e) => setReasonForVisit(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:border-teal-600 outline-none"
              required
            />
          </div>

          {/* Fee & Verification pill */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Reg: {doctor.councilRegistrationNumber}</span>
            </div>
            <div className="font-bold text-slate-900">
              Consultation Fee: <span className="text-teal-700">₹{doctor.consultationFee}</span>
            </div>
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Confirm Appointment Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
