import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  ShieldCheck,
  Phone,
  Bed,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  Users,
  Activity,
  AlertTriangle,
  FileText,
  Ambulance
} from 'lucide-react';

export const HospitalDashboard: React.FC = () => {
  const { hospitals, appointments, doctors, urgentDispatches } = useApp();

  const hospital = hospitals.find((h) => h.id === 'hosp-1') || hospitals[0];
  const affiliatedDocs = doctors.filter((d) => d.hospitalId === hospital.id || d.hospitalAffiliation.includes('Bhopal Memorial'));

  const [icuBeds, setIcuBeds] = useState(hospital.icuBedsAvailable);
  const [emergencyStatus, setEmergencyStatus] = useState(hospital.emergency24x7);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hospital Profile Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={hospital.image}
            alt={hospital.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-teal-400 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                Community Health Centre (CHC)
              </span>
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> State Verified Facility
              </span>
            </div>
            <h1 className="text-2xl font-black">{hospital.name}</h1>
            <p className="text-xs text-slate-300 font-medium">
              {hospital.accreditation}
            </p>
            <p className="text-[11px] text-slate-400">
              Address: {hospital.address}, {hospital.city} • Helpline: {hospital.emergencyNumber}
            </p>
          </div>
        </div>

        {/* Emergency Toggles / Quick Stats */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs text-center min-w-[100px]">
            <div className="text-slate-400 font-semibold">Total Beds</div>
            <div className="text-xl font-black text-white">{hospital.totalBeds}</div>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs text-center min-w-[100px]">
            <div className="text-slate-400 font-semibold">Free ICU Beds</div>
            <div className="text-xl font-black text-teal-400">{icuBeds}</div>
          </div>

          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs text-center min-w-[120px]">
            <div className="text-slate-400 font-semibold">24x7 Emergency</div>
            <div className="text-xs font-bold text-emerald-400 mt-1 uppercase">Active & Ready</div>
          </div>
        </div>
      </div>

      {/* Facilities & Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-700" />
            <h3 className="font-bold text-sm text-slate-900">Clinical Departments</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {hospital.departments.map((dept, i) => (
              <span
                key={i}
                className="text-xs font-medium bg-teal-50 text-teal-900 px-2.5 py-1 rounded-lg border border-teal-200"
              >
                {dept}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-700" />
            <h3 className="font-bold text-sm text-slate-900">Affiliated Doctors ({affiliatedDocs.length})</h3>
          </div>
          <div className="space-y-2">
            {affiliatedDocs.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800">{doc.name}</span>
                  <span className="text-[11px] text-slate-500 block">{doc.specialty}</span>
                </div>
                <span className="text-teal-700 font-semibold">Available</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-700" />
            <h3 className="font-bold text-sm text-slate-900">Verification & Accreditations</h3>
          </div>
          <div className="text-xs space-y-2 text-slate-600 leading-relaxed">
            <p>
              • National Quality Assurance Standards (NQAS) Certified Facility.
            </p>
            <p>
              • Designated First Referral Emergency Unit (FRU) for Bhopal North Division.
            </p>
            <p className="text-[11px] text-teal-800 font-semibold">
              Authorized to accept Ayushman Bharat PM-JAY digital health cards.
            </p>
          </div>
        </div>
      </div>

      {/* Incoming 1-Click Emergency & Serious Condition Dispatches */}
      {urgentDispatches.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-rose-950 flex items-center gap-2">
              <Ambulance className="w-5 h-5 text-rose-600 animate-pulse" />
              Incoming 1-Click Urgent Care & Dispatch Requests ({urgentDispatches.length})
            </h3>
            <span className="text-[10px] font-bold uppercase bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
              Medical History Attached
            </span>
          </div>
          <div className="divide-y divide-rose-200 text-xs">
            {urgentDispatches.map((d) => (
              <div key={d.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-rose-700">{d.requestCode}</span>
                    <span className="font-bold text-slate-900">{d.patientName}</span>
                    <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-rose-200 text-rose-800">
                      {d.bloodGroup}
                    </span>
                  </div>
                  <p className="text-slate-700 font-semibold">{d.conditionName}</p>
                  <p className="text-slate-500">
                    Address: {d.address} • Phone: {d.patientPhone} • Allergies: {d.allergies.join(', ')}
                  </p>
                </div>
                <span className="font-bold uppercase text-[10px] bg-rose-600 text-white px-3 py-1 rounded-full self-start sm:self-center">
                  {d.status.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hospital Referral & Inpatient Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-base text-slate-900">
          Recent Referral & Consultation Bookings
        </h3>
        <div className="divide-y divide-slate-100 text-xs">
          {appointments.slice(0, 3).map((apt) => (
            <div key={apt.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800">{apt.patientName}</span>
                <span className="text-slate-500 block">Consultation with {apt.doctorName} • {apt.appointmentDate} at {apt.appointmentTime}</span>
              </div>
              <span className="font-bold uppercase text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
