import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Baby,
  Heart,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Info,
  Syringe,
  Plus,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MaternalChildPageProps {
  onNavigate: (page: string) => void;
}

export const MaternalChildPage: React.FC<MaternalChildPageProps> = ({ onNavigate }) => {
  const { maternalRecord, childRecord, updateAncVisit, toggleChildVaccination } = useApp();

  const [activeTab, setActiveTab] = useState<'maternal' | 'child' | 'schemes'>('maternal');
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null);

  // ANC Completion handler
  const handleMarkAncCompleted = (visitId: string) => {
    updateAncVisit(visitId, true, 'Visit completed at Sultania Zanana CHC. Vitals stable.', '116/76', '11.8 g/dL');
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  // Vaccination toggle
  const handleToggleVax = (vaccineId: string, currentStatus: boolean) => {
    toggleChildVaccination(vaccineId, !currentStatus);
    if (!currentStatus) {
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <Baby className="w-3.5 h-3.5" />
            <span>Module 6 • Maternal & Child Healthcare (SDG 3 Target 3.1 & 3.2)</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Mother & Child Care Portal
          </h1>
          <p className="text-sm text-slate-600">
            Comprehensive antenatal tracking (ANC), childhood immunization tracker, and frontline ASHA worker connectivity.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('maternal')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'maternal'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            Maternal Health (ANC)
          </button>
          <button
            onClick={() => setActiveTab('child')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'child'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Syringe className="w-3.5 h-3.5 text-teal-600" />
            Child Immunization
          </button>
          <button
            onClick={() => setActiveTab('schemes')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'schemes'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            Government Welfare & Nutrition
          </button>
        </div>
      </div>

      {/* Frontline ASHA Sahayogini Banner */}
      <div className="bg-gradient-to-r from-teal-800 to-teal-950 text-white rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-teal-300 shrink-0 border border-white/20">
            <Baby className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-teal-300 font-bold">
              Assigned Frontline ASHA Worker:
            </div>
            <div className="text-base font-bold">{maternalRecord.assignedAshaWorker.name}</div>
            <div className="text-xs text-slate-300">{maternalRecord.assignedAshaWorker.subCentre}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${maternalRecord.assignedAshaWorker.phone}`}
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Call ASHA ({maternalRecord.assignedAshaWorker.phone})
          </a>
          <a
            href="tel:102"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            102 Janani Express
          </a>
        </div>
      </div>

      {/* TAB 1: MATERNAL HEALTH (ANC) */}
      {activeTab === 'maternal' && (
        <div className="space-y-8">
          {/* Gestational Progress Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold block mb-1">
                Expectant Mother
              </span>
              <h3 className="text-lg font-bold text-slate-900">{maternalRecord.motherName}</h3>
              <p className="text-xs text-slate-500">Blood Group: <strong>{maternalRecord.bloodGroup}</strong></p>
            </div>

            <div>
              <span className="text-xs text-slate-400 uppercase font-bold block mb-1">
                Gestational Age
              </span>
              <div className="text-2xl font-black text-teal-800">
                {maternalRecord.gestationalAgeWeeks} Weeks
              </div>
              <p className="text-xs text-slate-500 font-medium">Trimester {maternalRecord.currentTrimester}</p>
            </div>

            <div>
              <span className="text-xs text-slate-400 uppercase font-bold block mb-1">
                Estimated Due Date (EDD)
              </span>
              <div className="text-base font-bold text-slate-900">{maternalRecord.eddDate}</div>
              <p className="text-xs text-slate-500">LMP: {maternalRecord.lmpDate}</p>
            </div>

            <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3 text-xs">
              <span className="font-bold text-teal-950 block mb-1">Nutritional Supplementation</span>
              <p className="text-teal-800">
                {maternalRecord.ironFolicAcidTabletsGiven} IFA Tablets Dispensed under Anemia Mukt Bharat.
              </p>
            </div>
          </div>

          {/* Antenatal Care (ANC) Visits Timeline */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Antenatal Care (ANC) Mandatory Visit Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Government of India National Health Mission 4-visit protocol for safe institutional motherhood.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {maternalRecord.ancVisits.map((v) => {
                const isCompleted = v.status === 'completed';

                return (
                  <div
                    key={v.id}
                    className={`rounded-2xl border p-5 transition-all ${
                      isCompleted
                        ? 'bg-white border-teal-300 shadow-xs'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                            isCompleted
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          V{v.visitNumber}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">
                            ANC Checkup {v.visitNumber}
                          </h4>
                          <span className="text-xs text-slate-500 font-medium">
                            {v.recommendedWeek}
                          </span>
                        </div>
                      </div>

                      {isCompleted ? (
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Scheduled
                        </span>
                      )}
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100 text-xs space-y-1.5 text-slate-600">
                      {isCompleted ? (
                        <>
                          <div className="flex justify-between">
                            <span>Completed Date:</span>
                            <strong className="text-slate-800">{v.dateCompleted}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Vitals:</span>
                            <span>BP: {v.bp || '116/76'} • Hb: {v.hemoglobinLevel || '11.8 g/dL'}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 italic mt-1">{v.notes}</p>
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between">
                            <span>Target Date:</span>
                            <strong className="text-teal-700">{v.scheduledDate}</strong>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">{v.notes}</p>

                          <div className="pt-2">
                            <button
                              onClick={() => handleMarkAncCompleted(v.id)}
                              className="w-full py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Mark Checkup as Completed
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Maternal Red Flag Danger Signs */}
          <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <h3 className="font-bold text-sm text-rose-950 uppercase tracking-wide">
                Maternal Emergency Danger Signs (Immediate Referral)
              </h3>
            </div>
            <p className="text-xs text-rose-800 leading-relaxed">
              If the expectant mother develops any of the following symptoms, dial <strong>102 (Janani Express)</strong> or visit Sultania Zanana Maternity Hospital immediately:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1 text-xs">
              <div className="bg-white p-3 rounded-xl border border-rose-200 text-rose-900 font-medium">
                • Any vaginal bleeding or fluid leaking
              </div>
              <div className="bg-white p-3 rounded-xl border border-rose-200 text-rose-900 font-medium">
                • Severe persistent headache with blurred vision (Preeclampsia)
              </div>
              <div className="bg-white p-3 rounded-xl border border-rose-200 text-rose-900 font-medium">
                • High fever with chills or foul vaginal discharge
              </div>
              <div className="bg-white p-3 rounded-xl border border-rose-200 text-rose-900 font-medium">
                • Reduced or absent fetal movements
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CHILD IMMUNIZATION TRACKER */}
      {activeTab === 'child' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold block mb-0.5">
                Child Health Record
              </span>
              <h3 className="text-lg font-bold text-slate-900">{childRecord.childName}</h3>
              <p className="text-xs text-slate-500">
                DOB: {childRecord.dob} • Birth Weight: {childRecord.birthWeightKg} kg • Current Weight: {childRecord.currentWeightKg} kg
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500">Vaccinations Administered:</span>
              <div className="text-xl font-bold text-teal-800">
                {childRecord.vaccinations.filter((v) => v.completed).length} / {childRecord.vaccinations.length} Completed
              </div>
            </div>
          </div>

          {/* Vaccination Schedule Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">
                Universal Immunization Programme (UIP) India Schedule
              </h3>
              <span className="text-xs text-slate-500">Click toggle to update record</span>
            </div>

            <div className="divide-y divide-slate-100">
              {childRecord.vaccinations.map((vx) => (
                <div
                  key={vx.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        vx.completed
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <Syringe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900">{vx.vaccineName}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                          Due: {vx.dueAgeText}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Protects against: <strong>{vx.protectsAgainst}</strong>
                      </p>
                      {vx.completed && (
                        <p className="text-[11px] text-teal-700 font-medium mt-0.5">
                          Administered on {vx.administeredDate} • {vx.administeredAt || 'Primary Health Centre'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <button
                      onClick={() => handleToggleVax(vx.id, vx.completed)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        vx.completed
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-teal-700 hover:bg-teal-800 text-white shadow-xs'
                      }`}
                    >
                      {vx.completed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Vaccinated
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Mark Administered
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GOVERNMENT WELFARE & NUTRITION */}
      {activeTab === 'schemes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Pradhan Mantri Matru Vandana Yojana (PMMVY)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Maternity benefit of ₹5,000 provided in direct cash transfers to pregnant women and lactating mothers for first live birth, encouraging early registration and ANC visits.
            </p>
            <div className="text-xs text-teal-800 font-semibold">
              Eligible at all government dispensaries and ASHA sub-centres.
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Janani Shishu Suraksha Karyakram (JSSK) & 102
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Completely free transport, zero expense institutional delivery, free drugs, diagnostics, blood transfusion, and free food for mother and sick newborn infants up to 1 year.
            </p>
            <div className="text-xs text-rose-700 font-semibold">
              Dial 102 for free ambulance pickup to Sultania Zanana Hospital.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
