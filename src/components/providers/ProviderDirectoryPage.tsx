import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, Hospital, Pharmacy } from '../../types';
import {
  Search,
  Filter,
  Stethoscope,
  Building2,
  Store,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  Phone,
  Video,
  Star,
  PlusCircle,
  FileText,
  AlertCircle,
  X
} from 'lucide-react';

interface ProviderDirectoryPageProps {
  onSelectDoctorForBooking: (doctor: Doctor) => void;
}

export const ProviderDirectoryPage: React.FC<ProviderDirectoryPageProps> = ({
  onSelectDoctorForBooking
}) => {
  const { doctors, hospitals, pharmacies, submitProviderApplication } = useApp();

  // Search & Filter State
  const [activeTab, setActiveTab] = useState<'all' | 'doctors' | 'hospitals' | 'pharmacies'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Registration modal state
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [regProviderType, setRegProviderType] = useState<'doctor' | 'hospital' | 'pharmacy'>('doctor');
  const [regName, setRegName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [regAuthority, setRegAuthority] = useState('Madhya Pradesh Medical Council');
  const [regQualification, setRegQualification] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regCity, setRegCity] = useState('Bhopal');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');

  // Filtering Logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospitalAffiliation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.location.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === 'all' || doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    const matchesLocation =
      selectedLocation === 'all' || doc.location.city.toLowerCase() === selectedLocation.toLowerCase();
    const matchesVerification = !verifiedOnly || doc.verificationStatus === 'verified';
    return matchesSearch && matchesSpecialty && matchesLocation && matchesVerification;
  });

  const filteredHospitals = hospitals.filter((hosp) => {
    const matchesSearch =
      hosp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === 'all' || hosp.city.toLowerCase() === selectedLocation.toLowerCase();
    const matchesVerification = !verifiedOnly || hosp.verificationStatus === 'verified';
    return matchesSearch && matchesLocation && matchesVerification;
  });

  const filteredPharmacies = pharmacies.filter((pharm) => {
    const matchesSearch =
      pharm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharm.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === 'all' || pharm.city.toLowerCase() === selectedLocation.toLowerCase();
    const matchesVerification = !verifiedOnly || pharm.verificationStatus === 'verified';
    return matchesSearch && matchesLocation && matchesVerification;
  });

  const handleProviderApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitProviderApplication({
      providerType: regProviderType,
      applicantName: regName,
      registrationNumber: regNumber,
      authority: regAuthority,
      qualificationOrLicense: regQualification,
      address: regAddress,
      city: regCity,
      contactEmail: regEmail,
      contactPhone: regPhone,
      documents: [
        {
          docType: 'Official License / Council Registration',
          fileName: `${regName.replace(/\s+/g, '_')}_Registration.pdf`,
          fileSize: '1.6 MB',
          url: '#'
        }
      ]
    });
    setIsRegisterModalOpen(false);
    // Reset form
    setRegName('');
    setRegNumber('');
    setRegQualification('');
    setRegAddress('');
    setRegEmail('');
    setRegPhone('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header and Registration Trigger */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Module 2 • Verified Healthcare Provider Network</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Find Local Healthcare Providers
          </h1>
          <p className="text-sm text-slate-600">
            Search verified doctors, Community Health Centres (CHCs), and accredited pharmacies in Madhya Pradesh.
          </p>
        </div>

        <button
          onClick={() => setIsRegisterModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-2 self-start md:self-auto shadow-sm transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          Apply for Provider Verification
        </button>
      </div>

      {/* Verification Transparency Banner */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-teal-400 shrink-0" />
          <div>
            <span className="font-bold text-teal-300">Strict Multi-Stage Verification Workflow:</span>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Registration submitted → Council credentials inspected by Directorate Admin → Verified badge granted. Hospital affiliation and medical council registration are evaluated distinctly.
            </p>
          </div>
        </div>
        <div className="text-[10px] bg-slate-800 text-teal-200 px-3 py-1 rounded-lg border border-slate-700 shrink-0">
          Zero-Quackery Standard
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-100">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'all'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Providers ({doctors.length + hospitals.length + pharmacies.length})
          </button>
          <button
            onClick={() => setActiveTab('doctors')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'doctors'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            Doctors ({doctors.length})
          </button>
          <button
            onClick={() => setActiveTab('hospitals')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'hospitals'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Hospitals & CHCs ({hospitals.length})
          </button>
          <button
            onClick={() => setActiveTab('pharmacies')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'pharmacies'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            Pharmacies ({pharmacies.length})
          </button>
        </div>

        {/* Search Input & Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name, clinic, or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
            />
          </div>

          {/* Specialty Filter */}
          <div>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none bg-white"
            >
              <option value="all">All Medical Specialties</option>
              <option value="Internal Medicine">Internal Medicine / Physician</option>
              <option value="Gynecology">Obstetrics & Gynecology (Maternal)</option>
              <option value="Pediatrics">Pediatrics & Immunization</option>
              <option value="Pulmonology">Pulmonology (Respiratory)</option>
              <option value="Cardiology">Cardiology & Critical Care</option>
              <option value="Rural">Rural Community Medicine</option>
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none bg-white"
            >
              <option value="all">All Demonstration Locations</option>
              <option value="Bhopal">Bhopal District</option>
              <option value="Sehore">Sehore Rural Block</option>
              <option value="Raisen">Raisen Rural Block</option>
            </select>
          </div>

          {/* Verified Only Toggle */}
          <div className="flex items-center gap-2 px-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                Verified Only
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Directory Listings */}
      <div className="space-y-8">
        {/* SECTION: DOCTORS */}
        {(activeTab === 'all' || activeTab === 'doctors') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-teal-700" />
                Verified Doctors ({filteredDoctors.length})
              </h2>
            </div>

            {filteredDoctors.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center bg-white rounded-xl border border-slate-200">
                No doctors matched your search filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doc) => {
                  const isVerified = doc.verificationStatus === 'verified';
                  return (
                    <div
                      key={doc.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-teal-500 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top avatar & badges */}
                        <div className="flex items-start gap-3.5">
                          <img
                            src={doc.avatar}
                            alt={doc.name}
                            className="w-14 h-14 rounded-2xl object-cover shrink-0 border border-slate-200"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-bold text-sm text-slate-900 truncate">{doc.name}</h3>
                              {isVerified ? (
                                <span title="Verified by MP Medical Council & NMC">
                                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                                </span>
                              ) : (
                                <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-semibold">
                                  Under Review
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-semibold text-teal-800 truncate">{doc.specialty}</p>
                            <p className="text-[11px] text-slate-500 truncate">{doc.qualification}</p>
                            <div className="flex items-center gap-1 text-[11px] text-slate-600 mt-0.5">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                              <span className="font-bold">{doc.rating}</span>
                              <span className="text-slate-400">({doc.reviewCount})</span>
                              <span className="mx-1">•</span>
                              <span>{doc.experienceYears} yrs exp</span>
                            </div>
                          </div>
                        </div>

                        {/* Affiliation & Registration */}
                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                          <div className="flex items-start gap-1.5 text-slate-600">
                            <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            <span className="truncate">{doc.hospitalAffiliation}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>
                              {doc.location.area}, {doc.location.city} (~{doc.location.distanceKm} km away)
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                            <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            <span className="truncate">Reg #{doc.councilRegistrationNumber}</span>
                          </div>
                        </div>

                        {/* Consultation Modes */}
                        <div className="mt-3 flex items-center gap-1.5">
                          {doc.consultationModes.map((mode) => (
                            <span
                              key={mode}
                              className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md capitalize"
                            >
                              {mode.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer: Fee & Book button */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-bold">Consultation Fee</div>
                          <div className="text-sm font-bold text-slate-900">₹{doc.consultationFee}</div>
                        </div>
                        <button
                          onClick={() => onSelectDoctorForBooking(doc)}
                          className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          Book Appointment
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* SECTION: HOSPITALS & COMMUNITY HEALTH CENTRES */}
        {(activeTab === 'all' || activeTab === 'hospitals') && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-teal-700" />
              Participating Hospitals & CHCs ({filteredHospitals.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredHospitals.map((hosp) => (
                <div
                  key={hosp.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row gap-4 justify-between"
                >
                  <img
                    src={hosp.image}
                    alt={hosp.name}
                    className="w-full sm:w-36 h-36 rounded-xl object-cover shrink-0 border border-slate-100"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-900 px-2 py-0.5 rounded-md">
                          {hosp.type}
                        </span>
                        {hosp.emergency24x7 && (
                          <span className="text-[10px] font-bold uppercase bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md">
                            24x7 Emergency
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 mt-1">{hosp.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{hosp.address}, {hosp.city}</p>
                      <p className="text-[11px] text-teal-700 font-medium">{hosp.accreditation}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-600 pt-1">
                      <span>Total Beds: <strong>{hosp.totalBeds}</strong></span>
                      <span>Free ICU Beds: <strong className="text-emerald-700">{hosp.icuBedsAvailable}</strong></span>
                      <span>Distance: <strong>{hosp.distanceKm} km</strong></span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <a
                        href={`tel:${hosp.contactPhone}`}
                        className="text-teal-700 font-bold flex items-center gap-1 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {hosp.contactPhone}
                      </a>
                      <span className="text-slate-400 text-[11px]">Ambulance: {hosp.emergencyNumber}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: PHARMACIES */}
        {(activeTab === 'all' || activeTab === 'pharmacies') && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Store className="w-5 h-5 text-teal-700" />
              Verified Local Pharmacies ({filteredPharmacies.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPharmacies.map((pharm) => (
                <div
                  key={pharm.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-sm text-slate-900">{pharm.name}</h3>
                        <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      </div>
                      <span className="text-[11px] text-amber-500 font-bold flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-500" />
                        {pharm.rating}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-1">{pharm.address}, {pharm.city}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">License: {pharm.licenseNumber}</p>
                    <p className="text-[11px] text-slate-400">Timings: {pharm.timings}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span>Distance: <strong>{pharm.distanceKm} km</strong></span>
                    <span className="text-teal-700 font-semibold">Stock updated {pharm.lastStockUpdate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Provider Application Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">Healthcare Provider Verification Application</h3>
              </div>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProviderApplicationSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
                Submit your professional credentials. All submissions are reviewed by the State Health Directorate Administrator before a verified badge is granted.
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Provider Category
                </label>
                <select
                  value={regProviderType}
                  onChange={(e) => setRegProviderType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none bg-white"
                >
                  <option value="doctor">Medical Practitioner (Doctor)</option>
                  <option value="pharmacy">Retail Pharmacy / Chemist</option>
                  <option value="hospital">Hospital / Clinic / CHC</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Provider / Practice Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Harish Sharma / Sehore Medicare"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registration / License Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MPMC/2018/10492"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registration Authority
                  </label>
                  <input
                    type="text"
                    value={regAuthority}
                    onChange={(e) => setRegAuthority(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Qualification / Drug License Details
                </label>
                <input
                  type="text"
                  placeholder="e.g. MBBS, MD (General Medicine) or Form 20/21 Retail"
                  value={regQualification}
                  onChange={(e) => setRegQualification(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City / District</label>
                  <select
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none bg-white"
                  >
                    <option value="Bhopal">Bhopal</option>
                    <option value="Sehore">Sehore</option>
                    <option value="Raisen">Raisen</option>
                    <option value="Indore">Indore</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    placeholder="+91 98260 00000"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Clinic / Practice Address</label>
                <input
                  type="text"
                  placeholder="Street, area, landmark"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email</label>
                <input
                  type="email"
                  placeholder="dr.name@clinic.org"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <span className="font-semibold text-slate-900 block mb-1">Supporting Documentation</span>
                <span>Demo mode: Simulated document bundle (Council certificate, MBBS degree & ID) will be automatically attached for Administrator review.</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Application for Administrator Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
