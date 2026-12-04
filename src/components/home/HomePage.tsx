import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  Stethoscope,
  Pill,
  FileText,
  Baby,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  HeartPulse,
  Users,
  Building2,
  Award,
  Zap,
  Clock,
  Compass
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { doctors, pharmacies, selectedLocation, patientMedicalHistory, triggerOneClickUrgentCare } = useApp();

  const verifiedDoctorsCount = doctors.filter((d) => d.verificationStatus === 'verified').length;
  const verifiedPharmaciesCount = pharmacies.filter((p) => p.verificationStatus === 'verified').length;
  const activeSeriousCondition =
    patientMedicalHistory.seriousConditions.find((c) => c.id === patientMedicalHistory.activeConditionId) ||
    patientMedicalHistory.seriousConditions[0];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-slate-50 pt-10 pb-16 border-b border-teal-100/60">
        {/* Ambient Pulsing Glow Orbs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-teal-200/35 blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-cyan-200/35 blur-3xl pointer-events-none animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Brand Identity Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                <HeartPulse className="w-4 h-4 text-teal-600 animate-pulse" />
                <span className="tracking-wide">
                  <strong className="font-black text-slate-900">RAAH<span className="text-teal-700">SAATHI</span></strong> • Healthcare Access & Emergency Support
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Your Health Journey, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600">
                  Connected in One Place.
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Get AI-assisted health guidance, discover verified local healthcare providers, book consultations, manage prescriptions, and find prescribed medicines through one integrated platform.
              </p>

              {/* Location pill with live pulsing beacon */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>Serving Region: <strong>{selectedLocation}</strong></span>
              </div>

              {/* Primary Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => onNavigate('assessment')}
                  className="relative w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-700 via-teal-600 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-teal-700/30 hover:shadow-teal-700/50 transition-all hover:scale-[1.02] group ring-2 ring-teal-500/30 hover:ring-teal-400/80"
                >
                  {/* Subtle pulsing glow ring behind button */}
                  <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 opacity-30 group-hover:opacity-70 blur-xs animate-pulse -z-10" />
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-200 opacity-80"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                  </span>
                  <Activity className="w-5 h-5 text-teal-200 animate-pulse" />
                  <span>Assess My Symptoms</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('providers')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border-2 border-slate-300 hover:border-teal-600 flex items-center justify-center gap-2.5 shadow-xs transition-all"
                >
                  <Stethoscope className="w-5 h-5 text-teal-700" />
                  Find a Doctor
                </button>
              </div>

              {/* One-Click Care From Saved Medical History (for critically unwell patients unable to browse sections) */}
              <div className="mt-2 p-4 rounded-2xl bg-gradient-to-r from-rose-50 via-white to-amber-50/60 border border-rose-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                      Too Unwell to Browse? Saved Health History Ready
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-snug">
                    On file: <strong className="text-slate-900">{activeSeriousCondition.conditionName}</strong>
                  </p>
                </div>

                <button
                  onClick={() => triggerOneClickUrgentCare()}
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-rose-600/20 shrink-0 transition-all hover:scale-[1.02]"
                >
                  <Zap className="w-4 h-4 text-amber-200 animate-pulse" />
                  <span>1-Click Priority Consult</span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Innovation Showcase Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-teal-100 relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                      <HeartPulse className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">Raahsaathi Care Flow</div>
                      <div className="text-[10px] text-teal-700 font-semibold uppercase flex items-center gap-1.5">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                        </span>
                        Connected Care Journey
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vertical Step Nodes */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-teal-50/60 border border-teal-100">
                    <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      1
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-slate-900">AI Health Guidance</div>
                      <p className="text-slate-500 text-[11px]">Non-diagnostic symptom triage with immediate red-flag detection.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-teal-50/60 border border-teal-100">
                    <div className="w-7 h-7 rounded-lg bg-teal-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      2
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-slate-900">Verified Local Doctors</div>
                      <p className="text-slate-500 text-[11px]">MPMC & NMC registration verified before listing.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-teal-50/60 border border-teal-100">
                    <div className="w-7 h-7 rounded-lg bg-teal-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      3
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-slate-900">Prescription Vault & Pharmacy</div>
                      <p className="text-slate-500 text-[11px]">Digital doctor-signed Rx with real-time medicine stock check.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                    <div className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center text-xs font-bold shrink-0 animate-pulse">
                      4
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-rose-950">Maternal & Emergency Care</div>
                      <p className="text-rose-700 text-[11px]">ASHA network linkage, ANC reminders & 108 emergency dispatch.</p>
                    </div>
                  </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-lg font-bold text-teal-800">{verifiedDoctorsCount}</div>
                    <div className="text-[10px] text-slate-500 font-medium">Verified Doctors</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-lg font-bold text-teal-800">{verifiedPharmaciesCount}</div>
                    <div className="text-[10px] text-slate-500 font-medium">Pharmacies</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-lg font-bold text-rose-700 flex items-center justify-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                      </span>
                      24x7
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium">108 Hotline</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Innovation Diagram Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Raahsaathi Integrated Care Workflow
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Connecting Every Step from Symptom to Cure
          </h2>
          <p className="text-sm text-slate-600">
            Unlike fragmented apps, Raahsaathi unites clinical guidance, certified practitioners, and local medicine fulfillment into a single verified loop.
          </p>
        </div>

        {/* Horizontal Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-teal-700 uppercase">Step 1</span>
            <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">AI Symptom Assessment</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Patients enter symptoms, duration, and severity. Clear safety rules detect urgent warning signs and provide initial non-diagnostic education.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-teal-700 uppercase">Step 2</span>
            <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">Verified Local Doctors</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              System recommends the right specialty. Patients choose an accredited practitioner with verified medical council credentials.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-teal-700 uppercase">Step 3</span>
            <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">Prescription Vault</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Doctors generate tamper-evident digital prescriptions with dosage regimens, automatically saved in the patient’s vault.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <Pill className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-teal-700 uppercase">Step 4</span>
            <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">Medicine Availability</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Check live inventory at local pharmacies, prevent unverified antibiotic dispensing, and request delivery or pickup.
            </p>
          </div>
        </div>
      </section>

      {/* Rural & Semi-Urban Relevance Section */}
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/60 border border-teal-500/30 text-teal-300 text-xs font-semibold">
              <Users className="w-3.5 h-3.5" />
              <span>Empowering Grassroots Healthcare</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Designed for Rural and Semi-Urban Realities
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              In districts like Sehore and Raisen, patients often travel 30+ kilometres without knowing if a doctor is available or if pharmacies have essential fever, maternal, or antibiotic medicines. Raahsaathi bridges this critical gap.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal-800/80 text-teal-300 shrink-0">
                  <Baby className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">ASHA Sahayogini Connectivity</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Tracks antenatal care and immunization schedules linked directly to local frontline health workers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal-800/80 text-teal-300 shrink-0">
                  <Pill className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Pradhan Mantri Jan Aushadhi</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Highlights low-cost generic substitutes and reported inventory at government dispensaries.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal-800/80 text-teal-300 shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">102 Janani & 108 Emergency</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    One-click dispatch for maternal complications, snake bites, and severe dehydrations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal-800/80 text-teal-300 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Zero Quackery Enforcement</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Only state medical council verified doctors are permitted to consult and issue digital prescriptions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore Healthcare Services
          </h2>
          <p className="text-sm text-slate-600">
            Access our integrated health guidance, provider network, digital records, and emergency services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: AI Health Assessment */}
          <div
            onClick={() => onNavigate('assessment')}
            className="group cursor-pointer p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
              AI Symptom Assessment
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Input age, duration, symptoms, and red flags. Get educational triage, risk rating, and recommended medical specialty.
            </p>
            <div className="text-xs font-bold text-teal-700 flex items-center gap-1">
              Start Assessment <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Verified Doctor Directory */}
          <div
            onClick={() => onNavigate('providers')}
            className="group cursor-pointer p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
              Find a Doctor / Hospital
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Filter verified MBBS/MD doctors, Community Health Centres, and clinics by distance, specialty, and consultation modes.
            </p>
            <div className="text-xs font-bold text-teal-700 flex items-center gap-1">
              Browse Directory <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Prescription Vault */}
          <div
            onClick={() => onNavigate('prescriptions')}
            className="group cursor-pointer p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
              Prescription Vault & OCR
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Store doctor-issued prescriptions or upload paper slips with OCR extraction. One-click search for prescribed medicines.
            </p>
            <div className="text-xs font-bold text-teal-700 flex items-center gap-1">
              View My Vault <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: Medicine Availability */}
          <div
            onClick={() => onNavigate('medicines')}
            className="group cursor-pointer p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Pill className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
              Medicine Stock & Orders
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Locate in-stock generic and brand medicines in local pharmacies. Strict prescription verification for Schedule H drugs.
            </p>
            <div className="text-xs font-bold text-teal-700 flex items-center gap-1">
              Search Medicines <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 5: Mother & Child Care */}
          <div
            onClick={() => onNavigate('maternal-child')}
            className="group cursor-pointer p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Baby className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
              Mother & Child Healthcare
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Antenatal care (ANC) checkup timeline, gestational risk alerts, and full national childhood immunization schedules.
            </p>
            <div className="text-xs font-bold text-teal-700 flex items-center gap-1">
              Track Maternal Health <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 6: Emergency Support */}
          <div
            onClick={() => onNavigate('emergency')}
            className="group cursor-pointer p-6 rounded-2xl bg-rose-50/60 border border-rose-200 hover:border-rose-500 hover:shadow-lg transition-all relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative">
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600"></span>
              </span>
              <PhoneCall className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="text-lg font-bold text-rose-950 mb-2 group-hover:text-rose-700 transition-colors flex items-center gap-2">
              <span>Emergency Support 108</span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-rose-200/70 text-rose-800 animate-pulse">
                24x7
              </span>
            </h3>
            <p className="text-xs text-rose-800 leading-relaxed mb-4">
              Rapid 108/102 contact shortcuts, 24x7 trauma hospital capacities, critical first-aid guides, and verified public alerts.
            </p>
            <div className="text-xs font-bold text-rose-700 flex items-center gap-1">
              Emergency Guidance <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Call to action banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          {/* Ambient subtle glow */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-72 h-72 rounded-full bg-teal-400/10 blur-2xl pointer-events-none animate-pulse" />

          <div className="space-y-2 text-center md:text-left relative z-10">
            <h3 className="text-2xl font-bold">Need Medical Guidance or Immediate Support?</h3>
            <p className="text-sm text-teal-200 max-w-xl">
              Get an instant AI symptom assessment, locate verified doctors in your district, or connect with emergency care anytime.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 relative z-10">
            <button
              onClick={() => onNavigate('assessment')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-teal-900 font-bold text-sm hover:bg-teal-50 transition-colors shadow-md flex items-center justify-center gap-2 group"
            >
              <Activity className="w-4 h-4 text-teal-700 animate-pulse" />
              <span>Assess Symptoms Now</span>
            </button>
            <button
              onClick={() => onNavigate('emergency')}
              className="relative w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-500 transition-colors shadow-md flex items-center justify-center gap-2 group ring-2 ring-rose-400/40"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <PhoneCall className="w-4 h-4 animate-bounce" />
              <span>Emergency 108</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
