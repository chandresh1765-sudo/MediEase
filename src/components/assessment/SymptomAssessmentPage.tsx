import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  SymptomAssessmentInput,
  AssessmentResult,
  Doctor
} from '../../types';
import {
  COMMON_SYMPTOMS_CATALOG,
  RED_FLAG_WARNING_SIGNS,
  PRE_EXISTING_CONDITIONS,
  runAIAssessment
} from '../../utils/aiAssessment';
import {
  Activity,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  Search,
  User,
  HelpCircle,
  Stethoscope,
  Info,
  Calendar,
  RotateCcw,
  PhoneCall
} from 'lucide-react';

interface SymptomAssessmentPageProps {
  onNavigate: (page: string) => void;
  onSelectDoctorForBooking: (doctor: Doctor, prefillReason?: string) => void;
}

export const SymptomAssessmentPage: React.FC<SymptomAssessmentPageProps> = ({
  onNavigate,
  onSelectDoctorForBooking
}) => {
  const { doctors, currentUser } = useApp();

  // Form State
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('female');
  const [duration, setDuration] = useState<SymptomAssessmentInput['duration']>('1_to_3_days');
  const [severity, setSeverity] = useState<SymptomAssessmentInput['severity']>('moderate');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Fever / High Body Temperature', 'Cough (Dry or Productive)', 'Fatigue / Extreme Weakness']);
  const [warningSigns, setWarningSigns] = useState<string[]>([]);
  const [preExistingConditions, setPreExistingConditions] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState<string>('Experiencing persistent dry cough and body ache for 3 days. Feeling quite weak.');
  const [searchQuery, setSearchQuery] = useState('');

  // Assessment Output State
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  // Toggle symptom
  const toggleSymptom = (label: string) => {
    if (selectedSymptoms.includes(label)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== label));
    } else {
      setSelectedSymptoms([...selectedSymptoms, label]);
    }
  };

  // Toggle warning sign
  const toggleWarning = (text: string) => {
    if (warningSigns.includes(text)) {
      setWarningSigns(warningSigns.filter((w) => w !== text));
    } else {
      setWarningSigns([...warningSigns, text]);
    }
  };

  // Toggle pre-existing condition
  const toggleCondition = (cond: string) => {
    if (cond === 'None / No Known Conditions') {
      setPreExistingConditions(['None / No Known Conditions']);
      return;
    }
    const filtered = preExistingConditions.filter((c) => c !== 'None / No Known Conditions');
    if (filtered.includes(cond)) {
      setPreExistingConditions(filtered.filter((c) => c !== cond));
    } else {
      setPreExistingConditions([...filtered, cond]);
    }
  };

  // Handle Assessment Run
  const handleAssess = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEvaluating(true);
    setResult(null);

    const inputData: SymptomAssessmentInput = {
      age,
      gender,
      duration,
      severity,
      selectedSymptoms,
      warningSigns,
      additionalNotes,
      preExistingConditions
    };

    setTimeout(() => {
      const assessment = runAIAssessment(inputData, doctors);
      setResult(assessment);
      setIsEvaluating(false);

      // Scroll to result smoothly
      const el = document.getElementById('assessment-result-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  // Reset form
  const handleReset = () => {
    setAge(26);
    setGender('female');
    setDuration('1_to_3_days');
    setSeverity('moderate');
    setSelectedSymptoms(['Fever / High Body Temperature', 'Cough (Dry or Productive)', 'Fatigue / Extreme Weakness']);
    setWarningSigns([]);
    setPreExistingConditions([]);
    setAdditionalNotes('');
    setResult(null);
  };

  const filteredCatalog = COMMON_SYMPTOMS_CATALOG.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title & Introduction */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Module 1 • Clinical Decision Support Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          AI-Assisted Symptom Assessment
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Report your symptoms to receive structured educational guidance, risk triage, and match with verified local specialists in Madhya Pradesh.
        </p>
      </div>

      {/* Safety Notice & Medical Disclaimer Card */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold">Responsible AI Healthcare Safety Notice:</span>
          <p className="leading-relaxed">
            This assessment provides educational triage and does not offer definitive medical diagnoses, write prescriptions, or replace a clinical consultation. If experiencing acute chest crushing pain, severe breathlessness, or unconsciousness, <strong>dial 108 immediately</strong>.
          </p>
        </div>
      </div>

      {/* Immediate Warning Detection Alert (Shows in real-time if red flag selected) */}
      {warningSigns.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-5 shadow-lg animate-pulse-subtle">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-rose-950 uppercase tracking-wide">
                  Urgent Warning Signs Selected ({warningSigns.length})
                </h3>
                <p className="text-xs text-rose-800 mt-1 leading-relaxed">
                  You have indicated high-risk red flag signs: <strong>{warningSigns.join('; ')}</strong>.
                  Routine appointment booking should not delay acute emergency care.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('emergency')}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shrink-0 shadow-sm transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Emergency 108
            </button>
          </div>
        </div>
      )}

      {/* Assessment Form Card */}
      <form onSubmit={handleAssess} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
        {/* Step 1: Patient Demographics */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <User className="w-4 h-4 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">1. Basic Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Age (Years)
              </label>
              <input
                type="number"
                min="0"
                max="110"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Biological Sex / Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none bg-white"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Symptom Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none bg-white"
              >
                <option value="less_than_24h">Less than 24 Hours</option>
                <option value="1_to_3_days">1 to 3 Days (Sample Demo)</option>
                <option value="4_to_7_days">4 to 7 Days</option>
                <option value="1_to_2_weeks">1 to 2 Weeks</option>
                <option value="more_than_2_weeks">More than 2 Weeks</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Self-Reported Severity */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            2. Self-Reported Severity Level
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'mild', label: 'Mild', desc: 'Manageable, minimal interference with daily routine' },
              { id: 'moderate', label: 'Moderate', desc: 'Noticeable discomfort, impacts work or sleep' },
              { id: 'severe', label: 'Severe', desc: 'Severe distress, bedridden, difficulty functioning' },
              { id: 'critical', label: 'Critical', desc: 'Acute collapse, extreme difficulty' }
            ].map((sev) => {
              const isSelected = severity === sev.id;
              return (
                <button
                  type="button"
                  key={sev.id}
                  onClick={() => setSeverity(sev.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-teal-600 bg-teal-50/80 shadow-xs ring-1 ring-teal-600'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`text-xs font-bold ${isSelected ? 'text-teal-800' : 'text-slate-900'}`}>
                    {sev.label}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">{sev.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Searchable Symptom Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-slate-700">
              3. Select Symptoms ({selectedSymptoms.length} chosen)
            </label>
            <span className="text-[11px] text-slate-400">Click to select or remove</span>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search common symptoms (e.g. fever, cough, stomach pain, dizziness)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none"
            />
          </div>

          {/* Symptom Tag Pills */}
          <div className="flex flex-wrap gap-2 pt-1 max-h-48 overflow-y-auto p-1">
            {filteredCatalog.map((item) => {
              const isSelected = selectedSymptoms.includes(item.label);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => toggleSymptom(item.label)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-teal-200" />}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Red Flag Warning Signs Check */}
        <div className="space-y-3 p-4 rounded-xl bg-rose-50/50 border border-rose-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <label className="text-xs font-bold text-rose-950 uppercase tracking-wide">
              4. Critical Warning Signs (Emergency Red Flags)
            </label>
          </div>
          <p className="text-[11px] text-rose-800">
            Please check any of the following if currently present. This immediately activates emergency triage protocols.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {RED_FLAG_WARNING_SIGNS.map((w) => {
              const isChecked = warningSigns.includes(w.text);
              return (
                <label
                  key={w.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                    isChecked
                      ? 'bg-rose-100/90 border-rose-400 text-rose-950 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleWarning(w.text)}
                    className="mt-0.5 rounded text-rose-600 focus:ring-rose-500"
                  />
                  <span>{w.text}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Step 5: Optional Pre-Existing Medical History */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            5. Optional Pre-Existing Health Conditions
          </label>
          <div className="flex flex-wrap gap-2">
            {PRE_EXISTING_CONDITIONS.map((cond) => {
              const isSelected = preExistingConditions.includes(cond);
              return (
                <button
                  type="button"
                  key={cond}
                  onClick={() => toggleCondition(cond)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isSelected
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cond}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 6: Additional Details / Free Text */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            6. Additional Symptom Details or Description
          </label>
          <textarea
            rows={3}
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
            placeholder="e.g. Fever started 3 days ago around 101°F. Cough is dry with throat irritation. Taking paracetamol provides temporary relief..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:ring-1 focus:ring-teal-600 outline-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors order-2 sm:order-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Form
          </button>

          <button
            type="submit"
            disabled={isEvaluating}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-teal-700/20 transition-all hover:scale-[1.01] order-1 sm:order-2"
          >
            {isEvaluating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Running AI Clinical Triage...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-teal-200" />
                <span>Generate Health Guidance Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Structured Assessment Result Output Card */}
      {result && (
        <div
          id="assessment-result-section"
          className="bg-white rounded-2xl border-2 border-teal-600 shadow-xl overflow-hidden transition-all duration-300"
        >
          {/* Header with Risk Level Badge */}
          <div
            className={`p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              result.riskLevel === 'Emergency'
                ? 'bg-gradient-to-r from-rose-800 via-rose-700 to-rose-900'
                : result.riskLevel === 'Urgent'
                ? 'bg-gradient-to-r from-amber-700 via-amber-800 to-slate-900'
                : 'bg-gradient-to-r from-teal-800 via-teal-700 to-teal-900'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 border border-white/20">
                <Activity className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2.5 py-0.5 rounded-full">
                    {result.riskLevel} Urgency Rating
                  </span>
                  <span className="text-xs text-white/80">Triage Score: {result.riskScore}/100</span>
                </div>
                <h3 className="text-xl font-extrabold mt-1">Structured AI Health Guidance</h3>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs bg-white/20 text-white px-3 py-1.5 rounded-lg font-medium border border-white/20">
                Simulated AI Clinical Model
              </span>
            </div>
          </div>

          {/* Assessment Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Urgent Warning if present */}
            {result.urgentWarning && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 flex items-start gap-3 text-xs leading-relaxed font-semibold">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <span>{result.urgentWarning}</span>
              </div>
            )}

            {/* Reported Symptoms Summary */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Reported Clinical Profile Summary
              </div>
              <p className="text-sm text-slate-800 leading-relaxed font-medium">
                {result.summary}
              </p>
            </div>

            {/* Possible Explanations (Educational Only) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Info className="w-4 h-4 text-teal-700" />
                  Possible Health Explanations (Educational Guidance Only)
                </h4>
                <span className="text-[11px] text-slate-400">Non-definitive diagnosis</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.possibleConditions.map((cond, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">{cond.condition}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          cond.likelihood === 'High'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {cond.likelihood} Match
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{cond.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Specialist & Next Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
                <div className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                  Recommended Specialist
                </div>
                <div className="text-base font-bold text-teal-950 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-teal-700" />
                  {result.recommendedSpecialist}
                </div>
                <p className="text-xs text-teal-800 mt-1">
                  {result.suggestedAction}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Immediate Self-Care & Hydration Guidance
                </div>
                <ul className="space-y-1 text-xs text-slate-600">
                  {result.immediateGuidance.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Questions for the Doctor */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-slate-500" />
                Questions to Ask During Consultation
              </div>
              <ul className="space-y-1 text-xs text-slate-600">
                {result.questionsForDoctor.map((q, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">Q{i + 1}:</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Matched Verified Healthcare Providers */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Recommended Local Healthcare Providers
                  </h4>
                  <p className="text-xs text-slate-500">
                    Verified medical practitioners matching your recommended specialty in Bhopal & surrounding regions.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('providers')}
                  className="text-xs font-bold text-teal-700 hover:text-teal-800"
                >
                  View All Directory →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.matchedDoctors.slice(0, 2).map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:border-teal-500 transition-colors flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h5 className="font-bold text-sm text-slate-900 truncate">{doc.name}</h5>
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        </div>
                        <p className="text-xs text-slate-500 truncate">{doc.specialty}</p>
                        <p className="text-[11px] text-teal-700 font-medium">{doc.hospitalAffiliation}</p>
                        <p className="text-[11px] text-slate-400">Reg: {doc.councilRegistrationNumber}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="text-xs text-slate-600 font-semibold">
                        Fee: ₹{doc.consultationFee}
                      </div>
                      <button
                        onClick={() =>
                          onSelectDoctorForBooking(
                            doc,
                            `Assessment notes: ${result.summary} (Suspected: ${result.possibleConditions[0]?.condition || 'URTI'})`
                          )
                        }
                        className="px-3.5 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book Consultation
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
