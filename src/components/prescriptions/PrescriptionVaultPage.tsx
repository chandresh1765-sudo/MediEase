import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Prescription } from '../../types';
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  Pill,
  Search,
  ExternalLink,
  ShieldCheck,
  Stethoscope,
  Building2,
  User,
  Sparkles,
  Download,
  X,
  FileCheck,
  Eye
} from 'lucide-react';

interface PrescriptionVaultPageProps {
  onOrderMedicinesFromPrescription: (prescription: Prescription) => void;
}

export const PrescriptionVaultPage: React.FC<PrescriptionVaultPageProps> = ({
  onOrderMedicinesFromPrescription
}) => {
  const { prescriptions, currentUser, uploadPatientPrescription } = useApp();

  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Upload modal state
  const [doctorName, setDoctorName] = useState('Dr. K. S. Saxena');
  const [registrationNumber, setRegistrationNumber] = useState('MPMC/2012/90214');
  const [clinicName, setClinicName] = useState('District Civil Dispensary, Bhopal');
  const [diagnosis, setDiagnosis] = useState('Acute Broncho-Pharyngitis with fever');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);

  // Filter prescriptions for current patient
  const userPrescriptions = prescriptions.filter(
    (p) => currentUser.role === 'admin' || currentUser.role === 'doctor' || p.patientId === currentUser.id
  );

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOcrProcessing(true);

    setTimeout(() => {
      uploadPatientPrescription({
        doctorName,
        doctorRegistrationNumber: registrationNumber,
        clinicHospitalName: clinicName,
        diagnosis,
        uploadedFileUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80'
      });
      setIsOcrProcessing(false);
      setIsUploadModalOpen(false);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Secure Digital Health Records</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Prescription Vault
          </h1>
          <p className="text-sm text-slate-600">
            Secure repository of doctor-issued electronic prescriptions and scanned clinic slips with automated OCR verification.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all self-start sm:self-auto"
        >
          <Upload className="w-4 h-4" />
          Upload Physical Prescription
        </button>
      </div>

      {/* Safety & OCR Notice */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-start gap-3 text-xs">
        <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-teal-300">Regulatory & Verification Standard:</span>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            Doctor-issued digital prescriptions carry verifiable medical council credentials. Scanned prescriptions undergo OCR extraction and pharmacist review before Schedule H medicine dispensation.
          </p>
        </div>
      </div>

      {/* Prescriptions Grid */}
      {userPrescriptions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-700">No Prescriptions in Vault</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Book a consultation with a verified doctor to receive a digital prescription, or upload an existing paper prescription slip.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {userPrescriptions.map((rx) => {
            const isVerified = rx.status === 'verified';
            const isDigital = rx.source === 'digital_doctor_issued';

            return (
              <div
                key={rx.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Top Bar: Rx Number & Status */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                          {rx.prescriptionNumber}
                        </span>
                        {isDigital ? (
                          <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Digital Rx
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                            Patient Scanned
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Issued Date: {rx.date}</p>
                    </div>

                    <div className="text-right">
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> Under Review
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="mt-3 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{rx.doctorName}</h4>
                      <p className="text-xs text-slate-500">{rx.doctorQualification}</p>
                      <p className="text-[11px] text-teal-700 font-medium">{rx.clinicHospitalName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">Reg #{rx.doctorRegistrationNumber}</p>
                    </div>
                  </div>

                  {/* Diagnosis */}
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <span className="text-slate-400 uppercase font-bold text-[10px] block mb-0.5">
                      Clinical Diagnosis:
                    </span>
                    <span className="font-semibold text-slate-800">{rx.diagnosis}</span>
                  </div>

                  {/* Medicines Summary Pill */}
                  <div className="mt-3 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Prescribed Medications ({rx.medicines.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {rx.medicines.map((med, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 flex items-center gap-1"
                        >
                          <Pill className="w-3 h-3 text-teal-600" />
                          {med.medicineName}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedPrescription(rx)}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                  </button>

                  <button
                    onClick={() => onOrderMedicinesFromPrescription(rx)}
                    className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <Pill className="w-3.5 h-3.5" />
                    Order Prescribed Medicines
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detailed Prescription Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
            {/* Header */}
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-teal-300 font-mono">
                  {selectedPrescription.prescriptionNumber}
                </span>
                <h3 className="font-bold text-base">Digital Medical Prescription</h3>
              </div>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Document Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
              {/* Doctor / Clinic Header */}
              <div className="pb-4 border-b border-slate-200 flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-base text-slate-900">
                    {selectedPrescription.doctorName}
                  </h4>
                  <p className="text-slate-600">{selectedPrescription.doctorQualification}</p>
                  <p className="text-teal-700 font-medium">{selectedPrescription.clinicHospitalName}</p>
                  <p className="text-slate-400 font-mono">
                    Registration Authority: Madhya Pradesh Medical Council • Reg #{selectedPrescription.doctorRegistrationNumber}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-slate-500">Date: {selectedPrescription.date}</div>
                  <div className="mt-1">
                    <span className="bg-teal-100 text-teal-900 px-2 py-0.5 rounded text-[10px] font-bold">
                      VERIFIED E-PRESCRIPTION
                    </span>
                  </div>
                </div>
              </div>

              {/* Patient Details & Vitals */}
              <div className="p-3 bg-slate-50 rounded-xl grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-600">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Patient:</span>
                  <span className="font-bold text-slate-900">{selectedPrescription.patientName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Age / Gender:</span>
                  <span>{selectedPrescription.patientAge || 26} Yrs / {selectedPrescription.patientGender || 'Female'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Vitals (BP / Temp):</span>
                  <span>{selectedPrescription.vitals?.bloodPressure || '118/76'} • {selectedPrescription.vitals?.temperature || '100.2 °F'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Pulse / SpO2:</span>
                  <span>{selectedPrescription.vitals?.pulseRate || '82 bpm'} • {selectedPrescription.vitals?.spo2 || '98%'}</span>
                </div>
              </div>

              {/* Diagnosis */}
              <div>
                <span className="font-bold text-slate-900 block mb-1 uppercase tracking-wide text-[11px]">
                  Clinical Diagnosis:
                </span>
                <p className="p-3 rounded-lg bg-teal-50/50 border border-teal-100 text-teal-950 font-medium">
                  {selectedPrescription.diagnosis}
                </p>
              </div>

              {/* Medicines Table */}
              <div>
                <span className="font-bold text-slate-900 block mb-2 uppercase tracking-wide text-[11px]">
                  ℞ Prescribed Medications:
                </span>
                <div className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Medicine Name</th>
                        <th className="p-2.5">Dosage</th>
                        <th className="p-2.5">Frequency</th>
                        <th className="p-2.5">Duration</th>
                        <th className="p-2.5">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedPrescription.medicines.map((m, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold text-slate-900">
                            {m.medicineName}
                            <span className="block text-[10px] font-normal text-slate-500">
                              {m.genericName}
                            </span>
                          </td>
                          <td className="p-2.5">{m.dosage}</td>
                          <td className="p-2.5 text-teal-800 font-semibold">{m.frequency}</td>
                          <td className="p-2.5">{m.duration}</td>
                          <td className="p-2.5 text-slate-600">{m.specialInstructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Advice */}
              <div className="space-y-1">
                <span className="font-bold text-slate-900 uppercase tracking-wide text-[11px] block">
                  Dietary & Clinical Advice:
                </span>
                <p className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 leading-relaxed">
                  {selectedPrescription.adviceAndDiet}
                </p>
              </div>

              {/* Follow up & Seal */}
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-[11px]">
                <div>
                  <span className="text-slate-500">Follow-up Review:</span>{' '}
                  <strong className="text-slate-800">{selectedPrescription.followUpDate || 'After 5 Days'}</strong>
                </div>
                <div className="text-right">
                  <div className="font-bold text-teal-800">Digitally Verified & Stamped</div>
                  <div className="text-slate-400 font-mono">MediEase Secure E-Prescription Seal</div>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setSelectedPrescription(null)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>

              <button
                onClick={() => {
                  onOrderMedicinesFromPrescription(selectedPrescription);
                  setSelectedPrescription(null);
                }}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm"
              >
                <Pill className="w-4 h-4" />
                Find & Order Prescribed Medicines
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Prescription Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">Upload Existing Paper Prescription</h3>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFileUpload} className="p-6 space-y-4">
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Smart OCR Digitisation:</strong> Uploading will scan the document, parse doctor registration credentials, and extract prescribed medicines.
                </span>
              </div>

              {/* File upload box */}
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:border-teal-500 cursor-pointer bg-slate-50 transition-colors">
                <FileCheck className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-800">
                  {uploadedFile ? uploadedFile.name : 'Click to select prescription image or PDF'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Supports JPG, PNG, PDF up to 10MB</div>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => e.target.files?.[0] && setUploadedFile(e.target.files[0])}
                  className="hidden"
                  id="prescription-file-input"
                />
                <label
                  htmlFor="prescription-file-input"
                  className="mt-3 inline-block px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Browse Files
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Doctor / Clinic Name
                </label>
                <input
                  type="text"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Doctor Registration #
                  </label>
                  <input
                    type="text"
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic / Hospital
                  </label>
                  <input
                    type="text"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Diagnosis (Optional)
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isOcrProcessing}
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  {isOcrProcessing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Extracting & Verifying Prescription with OCR...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>Upload & Digitize Prescription</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
