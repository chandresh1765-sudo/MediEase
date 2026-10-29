import React, { useState, useEffect } from 'react';
import { Appointment } from '../../types';
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Activity,
  ShieldCheck,
  FileText,
  User,
  Clock
} from 'lucide-react';

interface TelemedicineRoomModalProps {
  appointment: Appointment;
  onClose: () => void;
  onIssuePrescription?: () => void;
}

export const TelemedicineRoomModal: React.FC<TelemedicineRoomModalProps> = ({
  appointment,
  onClose,
  onIssuePrescription
}) => {
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-slate-900 rounded-3xl border border-slate-700 max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl text-white">
        {/* Top Header */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600/30 text-teal-400 flex items-center justify-center border border-teal-500/30">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">{appointment.doctorName}</span>
                <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-400/30">
                  Encrypted Telemedicine Session
                </span>
              </div>
              <p className="text-xs text-slate-400">{appointment.doctorSpecialty} • {appointment.hospitalName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1 rounded-full text-xs font-mono text-teal-400 border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {formatDuration(callDuration)}
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Video Stage */}
        <div className="flex-1 relative bg-slate-950 p-4 flex flex-col md:flex-row gap-4 overflow-hidden">
          {/* Main Stage: Doctor Simulation */}
          <div className="flex-1 relative rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80"
              alt="Doctor Stream"
              className="w-full h-full object-cover opacity-85"
            />

            {/* Doctor Info Overlay */}
            <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>{appointment.doctorName} (Online)</span>
            </div>

            {/* Clinical Live Notes pill */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
              <div className="text-[10px] font-bold text-teal-400 uppercase tracking-wide">
                Chief Complaint Being Reviewed:
              </div>
              <div className="mt-0.5 truncate">{appointment.reasonForVisit}</div>
            </div>
          </div>

          {/* Side Panel: Patient Preview & Consultation Details */}
          <div className="w-full md:w-80 flex flex-col gap-3">
            {/* Patient Self Camera Preview */}
            <div className="h-44 rounded-2xl bg-slate-800 border border-slate-700 relative overflow-hidden flex items-center justify-center">
              {videoActive ? (
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80"
                  alt="Patient Video"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-4">
                  <User className="w-10 h-10 text-slate-500 mx-auto mb-1" />
                  <span className="text-xs text-slate-400">Camera Paused</span>
                </div>
              )}
              <div className="absolute bottom-2 left-2 bg-slate-950/80 px-2 py-0.5 rounded text-[10px]">
                You ({appointment.patientName})
              </div>
            </div>

            {/* Quick Consultation Notes Box */}
            <div className="flex-1 bg-slate-950/60 rounded-2xl p-4 border border-slate-800 text-xs space-y-3 overflow-y-auto">
              <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-teal-400" />
                Live Consultation Details
              </div>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Mode:</span>
                  <span className="font-medium capitalize">{appointment.consultationMode.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date:</span>
                  <span className="font-medium">{appointment.appointmentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <span className="text-teal-400 font-bold uppercase">{appointment.status}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                During this demonstration session, the doctor can prescribe medications directly into your Prescription Vault.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            Raahsaathi Verified Teleconsultation Protocol
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMicActive(!micActive)}
              className={`p-3 rounded-full transition-colors ${
                micActive ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
              }`}
            >
              {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setVideoActive(!videoActive)}
              className={`p-3 rounded-full transition-colors ${
                videoActive ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
              }`}
            >
              {videoActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button
              onClick={onClose}
              className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition-colors shadow-lg shadow-rose-900/30"
            >
              <PhoneOff className="w-4 h-4" />
              <span>Leave Consultation</span>
            </button>
          </div>

          <div className="text-xs text-teal-400">
            Audio & Video Secured
          </div>
        </div>
      </div>
    </div>
  );
};
