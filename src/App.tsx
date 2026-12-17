import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Doctor, Prescription } from './types';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { GuidedTourModal } from './components/common/GuidedTourModal';
import { HomePage } from './components/home/HomePage';
import { SymptomAssessmentPage } from './components/assessment/SymptomAssessmentPage';
import { ProviderDirectoryPage } from './components/providers/ProviderDirectoryPage';
import { ConsultationBookingModal } from './components/consultation/ConsultationBookingModal';
import { PrescriptionVaultPage } from './components/prescriptions/PrescriptionVaultPage';
import { MedicineDiscoveryPage } from './components/medicines/MedicineDiscoveryPage';
import { MaternalChildPage } from './components/maternal/MaternalChildPage';
import { EmergencySupportPage } from './components/emergency/EmergencySupportPage';
import { OneClickUrgentCareModal } from './components/emergency/OneClickUrgentCareModal';
import { PatientDashboard } from './components/dashboards/PatientDashboard';
import { DoctorDashboard } from './components/dashboards/DoctorDashboard';
import { HospitalDashboard } from './components/dashboards/HospitalDashboard';
import { PharmacyDashboard } from './components/dashboards/PharmacyDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');

  // Booking modal state
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<Doctor | null>(null);
  const [prefillReason, setPrefillReason] = useState<string>('');

  // Prescription order pre-fill state
  const [prefilledPrescriptionForOrder, setPrefilledPrescriptionForOrder] = useState<Prescription | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDoctorForBooking = (doctor: Doctor, reason?: string) => {
    setSelectedDoctorForBooking(doctor);
    if (reason) setPrefillReason(reason);
  };

  const handleOrderMedicinesFromPrescription = (prescription: Prescription) => {
    setPrefilledPrescriptionForOrder(prescription);
    handleNavigate('medicines');
  };

  const handleBookingSuccess = (appointmentId: string) => {
    setSelectedDoctorForBooking(null);
    setPrefillReason('');
    handleNavigate('patient-dashboard');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-slate-50 text-slate-800">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} />
        )}

        {currentPage === 'assessment' && (
          <SymptomAssessmentPage
            onNavigate={handleNavigate}
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
          />
        )}

        {currentPage === 'providers' && (
          <ProviderDirectoryPage
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
          />
        )}

        {currentPage === 'prescriptions' && (
          <PrescriptionVaultPage
            onOrderMedicinesFromPrescription={handleOrderMedicinesFromPrescription}
          />
        )}

        {currentPage === 'medicines' && (
          <MedicineDiscoveryPage
            prefilledPrescription={prefilledPrescriptionForOrder}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'maternal-child' && (
          <MaternalChildPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'emergency' && (
          <EmergencySupportPage />
        )}

        {/* Dashboards */}
        {currentPage === 'patient-dashboard' && (
          <PatientDashboard
            onNavigate={handleNavigate}
            onOrderMedicinesFromPrescription={handleOrderMedicinesFromPrescription}
          />
        )}

        {currentPage === 'doctor-dashboard' && (
          <DoctorDashboard />
        )}

        {currentPage === 'hospital-dashboard' && (
          <HospitalDashboard />
        )}

        {currentPage === 'pharmacy-dashboard' && (
          <PharmacyDashboard />
        )}

        {currentPage === 'admin-dashboard' && (
          <AdminDashboard />
        )}
      </main>

      {/* Booking Modal */}
      {selectedDoctorForBooking && (
        <ConsultationBookingModal
          doctor={selectedDoctorForBooking}
          prefillReason={prefillReason}
          onClose={() => setSelectedDoctorForBooking(null)}
          onSuccess={handleBookingSuccess}
        />
      )}

      {/* One-Click Priority Care Modal (from Saved Medical History) */}
      <OneClickUrgentCareModal />

      {/* 17-Step Master Demonstration Tour Modal */}
      <GuidedTourModal onNavigate={handleNavigate} />

      {/* Toast Notification Container */}
      <ToastContainer />

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
