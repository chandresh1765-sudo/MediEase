import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { VerificationStatus, HealthAlert } from '../../types';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Users,
  Building2,
  Store,
  Stethoscope,
  FileText,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Plus,
  Calendar,
  Pill,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    doctors,
    hospitals,
    pharmacies,
    appointments,
    orders,
    verificationApps,
    healthAlerts,
    reviewVerificationApplication,
    createHealthAlert,
    toggleAlertStatus,
    resetAllDemoData
  } = useApp();

  const [activeTab, setActiveTab] = useState<'verifications' | 'alerts' | 'overview'>('verifications');

  // New alert form state
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertCategory, setAlertCategory] = useState<HealthAlert['category']>('Vector-Borne');
  const [alertSeverity, setAlertSeverity] = useState<'critical' | 'warning' | 'info'>('warning');
  const [alertRegion, setAlertRegion] = useState('Bhopal & Sehore Districts');
  const [alertMessage, setAlertMessage] = useState('');
  const [advisoryStep1, setAdvisoryStep1] = useState('');
  const [advisoryStep2, setAdvisoryStep2] = useState('');

  const pendingApps = verificationApps.filter((a) => a.status === 'pending');
  const verifiedDoctors = doctors.filter((d) => d.verificationStatus === 'verified').length;
  const verifiedHospitals = hospitals.filter((h) => h.verificationStatus === 'verified').length;
  const verifiedPharmacies = pharmacies.filter((p) => p.verificationStatus === 'verified').length;

  const handleReview = (appId: string, status: VerificationStatus) => {
    let notes = 'Approved after inspecting State Medical Council / FDA drug license records.';
    if (status === 'rejected') notes = 'Credentials did not match state regulatory database.';
    if (status === 'more_info_needed') notes = 'Please provide updated annual practice certificate.';

    reviewVerificationApplication(appId, status, notes);

    if (status === 'verified') {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleCreateAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createHealthAlert({
      title: alertTitle,
      severity: alertSeverity,
      region: alertRegion,
      category: alertCategory,
      date: new Date().toISOString().split('T')[0],
      message: alertMessage,
      advisorySteps: [advisoryStep1, advisoryStep2].filter(Boolean),
      issuedBy: 'Directorate of Health Services, Madhya Pradesh'
    });

    setIsAlertModalOpen(false);
    setAlertTitle('');
    setAlertMessage('');
    setAdvisoryStep1('');
    setAdvisoryStep2('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-600/30 text-teal-400 flex items-center justify-center border-2 border-teal-400 shrink-0">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                Directorate of Health Services MP
              </span>
              <span className="text-xs text-teal-300">Central Regulatory Authority</span>
            </div>
            <h1 className="text-2xl font-black">Healthcare Administration Portal</h1>
            <p className="text-xs text-slate-300 font-medium">
              Administrator: {currentUser.name} • Satpura Bhawan, Bhopal
            </p>
            <p className="text-[11px] text-slate-400">
              Role: Regulatory compliance, provider verification, zero-quackery enforcement & epidemic alerts.
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'verifications'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Provider Verifications ({pendingApps.length})
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'alerts'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Public Health Alerts
          </button>
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Platform Metrics
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Pending Applications</span>
          <div className="text-2xl font-extrabold text-amber-600 mt-1">{pendingApps.length}</div>
          <span className="text-[10px] text-slate-400">Needs Review</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Verified Doctors</span>
          <div className="text-2xl font-extrabold text-teal-800 mt-1">{verifiedDoctors}</div>
          <span className="text-[10px] text-slate-400">MPMC / NMC Credentialed</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Verified Hospitals</span>
          <div className="text-2xl font-extrabold text-teal-800 mt-1">{verifiedHospitals}</div>
          <span className="text-[10px] text-slate-400">CHCs & District Facilities</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Verified Pharmacies</span>
          <div className="text-2xl font-extrabold text-teal-800 mt-1">{verifiedPharmacies}</div>
          <span className="text-[10px] text-slate-400">FDA Licensed</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Consultations</span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{appointments.length}</div>
          <span className="text-[10px] text-slate-400">Active Platform Visits</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-semibold">Medicine Orders</span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{orders.length}</div>
          <span className="text-[10px] text-slate-400">Prescription Dispatches</span>
        </div>
      </div>

      {/* TAB 1: PROVIDER VERIFICATION APPLICATION QUEUE */}
      {activeTab === 'verifications' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-700" />
                Provider Verification Review Queue ({verificationApps.length})
              </h2>
              <p className="text-xs text-slate-500">
                Inspect medical council registrations, qualifications, and certificates. Approving instantly grants the verified badge across the platform.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {verificationApps.map((app) => {
              const isPending = app.status === 'pending';
              const isVerified = app.status === 'verified';

              return (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-slate-900">{app.applicantName}</h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-900 px-2 py-0.5 rounded-full">
                          {app.providerType}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isVerified
                              ? 'bg-emerald-100 text-emerald-800'
                              : isPending
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Submitted: {app.submittedAt} • Location: {app.address}, {app.city}
                      </p>
                    </div>

                    <div className="text-right text-xs">
                      <span className="font-semibold text-slate-800">{app.contactEmail}</span>
                      <span className="text-slate-400 block">{app.contactPhone}</span>
                    </div>
                  </div>

                  {/* Credentials & Authority breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Registration / License #
                      </span>
                      <span className="font-mono font-bold text-teal-900">{app.registrationNumber}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Registration Authority
                      </span>
                      <span className="font-medium">{app.authority}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Claimed Qualification
                      </span>
                      <span className="font-medium">{app.qualificationOrLicense}</span>
                    </div>
                  </div>

                  {/* Submitted Documents Inspection */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Submitted Supporting Verification Documents:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {app.documents.map((doc, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 flex items-center gap-2"
                        >
                          <FileText className="w-3.5 h-3.5 text-teal-700" />
                          <span>{doc.docType} ({doc.fileName})</span>
                          <span className="text-[10px] text-slate-400">[{doc.fileSize}]</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Admin notes if reviewed */}
                  {app.adminReviewNotes && (
                    <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950">
                      <span className="font-bold block mb-0.5">Administrator Review Notes:</span>
                      {app.adminReviewNotes}
                    </div>
                  )}

                  {/* Review Actions */}
                  {isPending && (
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Action Required: Inspect credentials against council register and make determination.
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleReview(app.id, 'rejected')}
                          className="px-3.5 py-1.5 rounded-xl border border-rose-300 hover:bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>

                        <button
                          onClick={() => handleReview(app.id, 'more_info_needed')}
                          className="px-3.5 py-1.5 rounded-xl border border-amber-300 hover:bg-amber-50 text-amber-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          Request More Info
                        </button>

                        <button
                          onClick={() => handleReview(app.id, 'verified')}
                          className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve & Grant Verified Badge
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PUBLIC HEALTH ALERTS MANAGEMENT */}
      {activeTab === 'alerts' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Community Health Alerts & Epidemic Advisories
              </h2>
              <p className="text-xs text-slate-500">
                Broadcast public health directives across patient and provider dashboards in Madhya Pradesh.
              </p>
            </div>

            <button
              onClick={() => setIsAlertModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Broadcast New Health Alert
            </button>
          </div>

          <div className="space-y-3">
            {healthAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        alert.severity === 'critical'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {alert.severity} • {alert.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{alert.region}</span>
                    <span className="text-xs text-slate-400">({alert.date})</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{alert.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{alert.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <button
                    onClick={() => toggleAlertStatus(alert.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      alert.active
                        ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                        : 'bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    {alert.active ? 'Deactivate Alert' : 'Activate Broadcast'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PLATFORM METRICS & DATA CONTROLS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-slate-900">
              Prototype Demonstration Data Management
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              During competition demonstrations and judge evaluations, you can reset all appointments, prescriptions, stock quantities, and verification requests to the pristine demonstration default.
            </p>

            <button
              onClick={resetAllDemoData}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-teal-400" />
              Reset All Demonstration State to Default Seed
            </button>
          </div>
        </div>
      )}

      {/* Create Alert Modal */}
      {isAlertModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base">Broadcast Community Health Alert</h3>
              </div>
              <button
                onClick={() => setIsAlertModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAlertSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Alert Title</label>
                <input
                  type="text"
                  placeholder="e.g. Seasonal Vector-Borne Dengue Precaution"
                  value={alertTitle}
                  onChange={(e) => setAlertTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Severity</label>
                  <select
                    value={alertSeverity}
                    onChange={(e) => setAlertSeverity(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none bg-white"
                  >
                    <option value="warning">Warning (High Caution)</option>
                    <option value="critical">Critical (Immediate Action)</option>
                    <option value="info">Informational</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target District</label>
                  <input
                    type="text"
                    value={alertRegion}
                    onChange={(e) => setAlertRegion(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Advisory Message</label>
                <textarea
                  rows={3}
                  value={alertMessage}
                  onChange={(e) => setAlertMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Key Action Step 1</label>
                <input
                  type="text"
                  placeholder="e.g. Empty stagnant cooler water every 5 days."
                  value={advisoryStep1}
                  onChange={(e) => setAdvisoryStep1(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Key Action Step 2</label>
                <input
                  type="text"
                  placeholder="e.g. Rush to CHC for platelet check if fever > 48h."
                  value={advisoryStep2}
                  onChange={(e) => setAdvisoryStep2(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Publish Alert to Platform
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
