import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EmergencyFacility, HealthAlert } from '../../types';
import {
  PhoneCall,
  AlertTriangle,
  Building2,
  HeartPulse,
  ShieldAlert,
  MapPin,
  Clock,
  CheckCircle2,
  Activity,
  Flame,
  Droplet,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  Zap
} from 'lucide-react';

export const EmergencySupportPage: React.FC = () => {
  const { emergencyFacilities, healthAlerts, patientMedicalHistory, triggerOneClickUrgentCare } = useApp();

  const [expandedFirstAid, setExpandedFirstAid] = useState<string | null>('cardiac');
  const activeCondition =
    patientMedicalHistory.seriousConditions.find(
      (c) => c.id === patientMedicalHistory.activeConditionId
    ) || patientMedicalHistory.seriousConditions[0];

  const emergencyHelplines = [
    { number: '108', title: 'State Ambulance & Trauma Dispatch', desc: '24x7 Free Emergency Medical Ambulance Service', bg: 'bg-rose-600', ring: 'ring-rose-500' },
    { number: '102', title: 'Janani Express (Maternal & Infant)', desc: 'Free emergency transport for pregnant women & infants', bg: 'bg-teal-600', ring: 'ring-teal-500' },
    { number: '112', title: 'National Emergency Response (All in One)', desc: 'Police, Fire & Disaster Assistance', bg: 'bg-blue-600', ring: 'ring-blue-500' },
    { number: '104', title: 'MP State Medical Helpline & Counseling', desc: 'Telephonic medical triage & advice', bg: 'bg-purple-600', ring: 'ring-purple-500' }
  ];

  const firstAidProtocols = [
    {
      id: 'cardiac',
      title: 'Suspected Heart Attack / Acute Severe Chest Pain',
      summary: 'Crushing chest pressure radiating to left arm, sweating, breathlessness.',
      steps: [
        'Call 108 immediately. State "Suspected Cardiac Arrest / Heart Attack".',
        'Have patient sit down and rest in comfortable semi-reclined position (W-position).',
        'Loosen tight clothing around neck and waist.',
        'If advised by medical dispatch and patient is not allergic, chew one 300mg Aspirin tablet.',
        'Do NOT allow patient to walk or exert themselves. Prepare for CPR if breathing stops.'
      ]
    },
    {
      id: 'breathlessness',
      title: 'Severe Respiratory Distress / Asthma / SpO2 Drop',
      summary: 'Gasping for breath, bluish lips, wheezing, unable to speak full sentences.',
      steps: [
        'Sit patient upright leaning slightly forward with arms resting on knees.',
        'Check SpO2 with a pulse oximeter if available. Value < 92% requires urgent hospital oxygen.',
        'Help patient administer 2-4 puffs of emergency rescue inhaler (Salbutamol) via spacer.',
        'Maintain open airflow in room (open windows). Call 108 without delay.'
      ]
    },
    {
      id: 'snakebite',
      title: 'Rural Snake Bite Management (Sehore / Raisen Protocol)',
      summary: 'Fang puncture marks, rapid swelling, numbness, paralysis.',
      steps: [
        'Keep patient completely calm and still. Movement accelerates venom circulation.',
        'Immobilize the bitten limb using a splint at or below heart level.',
        'Do NOT cut the wound, do NOT attempt to suck venom, and do NOT apply tight tourniquets.',
        'Rush directly to the nearest CHC or District Hospital with Anti-Snake Venom (ASV).'
      ]
    },
    {
      id: 'heatstroke',
      title: 'Severe Dehydration & Heat Stroke',
      summary: 'Body temp > 103°F, dry hot skin, confusion, vomiting, rapid pulse.',
      steps: [
        'Move patient immediately to cool shaded or air-conditioned area.',
        'Remove excess clothing and fan vigorously.',
        'Apply cool wet cloths to neck, armpits, and groin.',
        'If conscious, give sips of chilled ORS or clean drinking water. If drowsy, call 108.'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>24x7 Emergency Response System</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Emergency Support & Health Alerts
        </h1>
        <p className="text-sm text-slate-600">
          Instant government helpline shortcuts, verified nearby trauma centres, and immediate first-aid protocols.
        </p>
      </div>

      {/* One-Click Care Using Saved Medical History */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-rose-700">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rose-200">
            <HeartPulse className="w-4 h-4 text-rose-300 animate-pulse" />
            <span>Patient Too Unwell to Fill Forms?</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black">
            1-Click Specialist Consult & Ambulance From Saved History
          </h2>
          <p className="text-xs text-rose-100/90 max-w-2xl">
            Saved Condition: <strong>{activeCondition.conditionName}</strong> • Blood Group: <strong>{patientMedicalHistory.bloodGroup}</strong> • Allergies & Past Prescriptions automatically attached.
          </p>
        </div>
        <button
          onClick={() => triggerOneClickUrgentCare()}
          className="px-6 py-3.5 rounded-xl bg-white hover:bg-rose-50 text-rose-900 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shrink-0 transition-all hover:scale-[1.02]"
        >
          <Zap className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>Activate 1-Click Care Now</span>
        </button>
      </div>

      {/* Emergency Helpline Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {emergencyHelplines.map((item) => (
          <a
            key={item.number}
            href={`tel:${item.number}`}
            className={`${item.bg} text-white p-5 rounded-2xl shadow-lg hover:scale-105 transition-all flex flex-col justify-between space-y-3 group`}
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl font-black tracking-tight">{item.number}</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <PhoneCall className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-sm leading-snug">{item.title}</h3>
              <p className="text-[11px] text-white/80 mt-1">{item.desc}</p>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider bg-white/20 py-1 px-2 rounded-md text-center">
              Click to Call Toll-Free
            </div>
          </a>
        ))}
      </div>

      {/* Active Public Health Alerts Banner */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Active Community Health Alerts (Directorate of Health Services)
          </h2>
        </div>

        <div className="space-y-3">
          {healthAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-5 rounded-2xl border transition-all ${
                alert.severity === 'critical'
                  ? 'bg-rose-50/70 border-rose-300'
                  : alert.severity === 'warning'
                  ? 'bg-amber-50/70 border-amber-300'
                  : 'bg-teal-50/70 border-teal-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      alert.severity === 'critical'
                        ? 'bg-rose-200 text-rose-900'
                        : alert.severity === 'warning'
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-teal-200 text-teal-900'
                    }`}
                  >
                    {alert.severity} • {alert.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Region: {alert.region}</span>
                </div>
                <span className="text-xs text-slate-400">Issued: {alert.date}</span>
              </div>

              <div className="mt-3 space-y-2">
                <h4 className="font-bold text-sm text-slate-900">{alert.title}</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{alert.message}</p>

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-900 block mb-1">
                    Key Advisory Action Steps:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {alert.advisorySteps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <span className="text-teal-700 font-bold">•</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Nearby Emergency Trauma Hospitals */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-teal-700" />
            <h2 className="text-lg font-bold text-slate-900">
              Nearby 24x7 Emergency Trauma Facilities
            </h2>
          </div>
          <span className="text-xs text-slate-500">Showing verified emergency centres</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {emergencyFacilities.map((fac) => (
            <div
              key={fac.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-rose-400 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-base text-slate-900">{fac.name}</h3>
                    <p className="text-xs text-rose-700 font-semibold">{fac.type}</p>
                    <p className="text-xs text-slate-500 mt-1">{fac.address}, {fac.city}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-lg shrink-0">
                    ~{fac.distanceKm} km away
                  </span>
                </div>

                {/* Capabilities grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>24x7 Trauma</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Free ICU: <strong>{fac.icuBedsFree}</strong></span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Blood Bank: {fac.hasBloodBank ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>

              {/* Call & Navigation Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <a
                  href={`tel:${fac.phone}`}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Call Emergency Desk
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(fac.name + ' ' + fac.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-700" />
                  Map Navigation
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Critical First-Aid Protocols */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-rose-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Critical Emergency First-Aid Protocols (Before Ambulance Arrives)
          </h2>
        </div>

        <div className="space-y-3">
          {firstAidProtocols.map((protocol) => {
            const isExpanded = expandedFirstAid === protocol.id;

            return (
              <div
                key={protocol.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setExpandedFirstAid(isExpanded ? null : protocol.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{protocol.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{protocol.summary}</p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-slate-50/70 border-t border-slate-100 space-y-2 text-xs">
                    <div className="font-bold text-slate-800 uppercase tracking-wide text-[11px]">
                      Recommended Immediate Actions:
                    </div>
                    <ul className="space-y-1.5 text-slate-700">
                      {protocol.steps.map((st, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
