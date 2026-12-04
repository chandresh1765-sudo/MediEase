import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Doctor,
  Hospital,
  Pharmacy,
  Medicine,
  PharmacyInventoryItem,
  Appointment,
  Prescription,
  MedicineOrder,
  MaternalHealthRecord,
  ChildHealthRecord,
  EmergencyFacility,
  HealthAlert,
  ProviderVerificationApplication,
  PlatformNotification,
  VerificationStatus,
  PatientMedicalHistory,
  UrgentCareDispatch
} from '../types';
import {
  DEMO_USERS,
  INITIAL_DOCTORS,
  INITIAL_HOSPITALS,
  INITIAL_PHARMACIES,
  INITIAL_MEDICINES,
  INITIAL_INVENTORY,
  INITIAL_APPOINTMENTS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_ORDERS,
  INITIAL_MATERNAL_RECORD,
  INITIAL_CHILD_RECORD,
  INITIAL_EMERGENCY_FACILITIES,
  INITIAL_HEALTH_ALERTS,
  INITIAL_VERIFICATION_APPLICATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PATIENT_MEDICAL_HISTORY
} from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;

  doctors: Doctor[];
  hospitals: Hospital[];
  pharmacies: Pharmacy[];
  medicines: Medicine[];
  inventory: PharmacyInventoryItem[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  orders: MedicineOrder[];
  maternalRecord: MaternalHealthRecord;
  childRecord: ChildHealthRecord;
  emergencyFacilities: EmergencyFacility[];
  healthAlerts: HealthAlert[];
  verificationApps: ProviderVerificationApplication[];
  notifications: PlatformNotification[];
  patientMedicalHistory: PatientMedicalHistory;
  urgentDispatches: UrgentCareDispatch[];
  activeUrgentDispatch: UrgentCareDispatch | null;
  setActiveUrgentDispatch: (dispatch: UrgentCareDispatch | null) => void;
  showOneClickCareModal: boolean;
  setShowOneClickCareModal: (show: boolean) => void;
  toasts: Toast[];

  // Actions
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  dismissToast: (id: string) => void;
  createAppointment: (apt: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status'], clinicalNotes?: string, prescriptionId?: string) => void;
  issueDoctorPrescription: (rx: Omit<Prescription, 'id' | 'createdAt' | 'prescriptionNumber' | 'status' | 'source'>) => Prescription;
  uploadPatientPrescription: (rx: Partial<Prescription> & { fileName?: string }) => Prescription;
  verifyPrescription: (id: string, status: Prescription['status'], pharmacistName?: string) => void;
  createMedicineOrder: (order: Omit<MedicineOrder, 'id' | 'createdAt' | 'updatedAt' | 'orderNumber' | 'status'>) => MedicineOrder;
  updateOrderStatus: (id: string, status: MedicineOrder['status'], notes?: string) => void;
  updateMedicineStock: (pharmacyId: string, medicineId: string, inStock: boolean, stockQuantity: number) => void;
  updateAncVisit: (visitId: string, completed: boolean, notes?: string, bp?: string, hb?: string) => void;
  toggleChildVaccination: (vaccineId: string, completed: boolean, administeredDate?: string) => void;
  submitProviderApplication: (app: Omit<ProviderVerificationApplication, 'id' | 'submittedAt' | 'status'>) => void;
  reviewVerificationApplication: (appId: string, status: VerificationStatus, adminNotes?: string) => void;
  createHealthAlert: (alert: Omit<HealthAlert, 'id' | 'active'>) => void;
  toggleAlertStatus: (alertId: string) => void;
  markNotificationRead: (id: string) => void;
  setActiveSeriousCondition: (conditionId: string) => void;
  triggerOneClickUrgentCare: (options?: {
    conditionId?: string;
    serviceMode?: UrgentCareDispatch['serviceMode'];
  }) => UrgentCareDispatch;
  switchUrgentCareCondition: (dispatchId: string, conditionId: string) => void;
  upgradeDispatchServiceMode: (dispatchId: string, serviceMode: UrgentCareDispatch['serviceMode']) => void;
  resetAllDemoData: () => void;

  // Guided walkthrough demo step
  guidedStep: number;
  setGuidedStep: (step: number) => void;
  showGuidedTour: boolean;
  setShowGuidedTour: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Current logged in user & role
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('raahsaathi_user');
    return saved ? JSON.parse(saved) : DEMO_USERS.patient;
  });

  const [selectedLocation, setSelectedLocation] = useState<string>(() => {
    return localStorage.getItem('raahsaathi_location') || 'Bhopal (All Zones)';
  });

  // State collections with localStorage support
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('raahsaathi_doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [hospitals, setHospitals] = useState<Hospital[]>(() => {
    const saved = localStorage.getItem('raahsaathi_hospitals');
    return saved ? JSON.parse(saved) : INITIAL_HOSPITALS;
  });

  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(() => {
    const saved = localStorage.getItem('raahsaathi_pharmacies');
    return saved ? JSON.parse(saved) : INITIAL_PHARMACIES;
  });

  const [medicines] = useState<Medicine[]>(INITIAL_MEDICINES);

  const [inventory, setInventory] = useState<PharmacyInventoryItem[]>(() => {
    const saved = localStorage.getItem('raahsaathi_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('raahsaathi_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() => {
    const saved = localStorage.getItem('raahsaathi_prescriptions');
    return saved ? JSON.parse(saved) : INITIAL_PRESCRIPTIONS;
  });

  const [orders, setOrders] = useState<MedicineOrder[]>(() => {
    const saved = localStorage.getItem('raahsaathi_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [maternalRecord, setMaternalRecord] = useState<MaternalHealthRecord>(() => {
    const saved = localStorage.getItem('raahsaathi_maternal');
    return saved ? JSON.parse(saved) : INITIAL_MATERNAL_RECORD;
  });

  const [childRecord, setChildRecord] = useState<ChildHealthRecord>(() => {
    const saved = localStorage.getItem('raahsaathi_child');
    return saved ? JSON.parse(saved) : INITIAL_CHILD_RECORD;
  });

  const [emergencyFacilities] = useState<EmergencyFacility[]>(INITIAL_EMERGENCY_FACILITIES);

  const [healthAlerts, setHealthAlerts] = useState<HealthAlert[]>(() => {
    const saved = localStorage.getItem('raahsaathi_alerts');
    return saved ? JSON.parse(saved) : INITIAL_HEALTH_ALERTS;
  });

  const [verificationApps, setVerificationApps] = useState<ProviderVerificationApplication[]>(() => {
    const saved = localStorage.getItem('raahsaathi_verifications');
    return saved ? JSON.parse(saved) : INITIAL_VERIFICATION_APPLICATIONS;
  });

  const [notifications, setNotifications] = useState<PlatformNotification[]>(() => {
    const saved = localStorage.getItem('raahsaathi_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [patientMedicalHistory, setPatientMedicalHistory] = useState<PatientMedicalHistory>(() => {
    const saved = localStorage.getItem('raahsaathi_medical_history');
    return saved ? JSON.parse(saved) : INITIAL_PATIENT_MEDICAL_HISTORY;
  });

  const [urgentDispatches, setUrgentDispatches] = useState<UrgentCareDispatch[]>(() => {
    const saved = localStorage.getItem('raahsaathi_urgent_dispatches');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeUrgentDispatch, setActiveUrgentDispatch] = useState<UrgentCareDispatch | null>(null);
  const [showOneClickCareModal, setShowOneClickCareModal] = useState<boolean>(false);

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [guidedStep, setGuidedStep] = useState<number>(1);
  const [showGuidedTour, setShowGuidedTour] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('raahsaathi_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_location', selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_hospitals', JSON.stringify(hospitals));
  }, [hospitals]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_pharmacies', JSON.stringify(pharmacies));
  }, [pharmacies]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_maternal', JSON.stringify(maternalRecord));
  }, [maternalRecord]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_child', JSON.stringify(childRecord));
  }, [childRecord]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_alerts', JSON.stringify(healthAlerts));
  }, [healthAlerts]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_verifications', JSON.stringify(verificationApps));
  }, [verificationApps]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_medical_history', JSON.stringify(patientMedicalHistory));
  }, [patientMedicalHistory]);

  useEffect(() => {
    localStorage.setItem('raahsaathi_urgent_dispatches', JSON.stringify(urgentDispatches));
  }, [urgentDispatches]);

  // Toast handler
  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Switch demo roles
  const switchRole = (role: UserRole) => {
    const newUser = DEMO_USERS[role];
    if (newUser) {
      setCurrentUser(newUser);
      showToast(`Switched active portal to: ${newUser.name} (${role.toUpperCase()})`, 'info');
    }
  };

  // Create Appointment
  const createAppointment = (aptData: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment => {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now().toString().slice(-4)}`,
      status: 'confirmed', // Confirmed immediately in demo prototype
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };

    setAppointments((prev) => [newApt, ...prev]);

    // Add notification for doctor
    const docNotif: PlatformNotification = {
      id: `notif-${Date.now()}`,
      recipientUserId: aptData.doctorId,
      recipientRole: 'doctor',
      title: 'New Consultation Booked',
      message: `${aptData.patientName} booked a consultation for ${aptData.appointmentDate} at ${aptData.appointmentTime}. Reason: ${aptData.reasonForVisit}`,
      type: 'appointment',
      linkToModule: 'doctor-dashboard',
      timestamp: 'Just now',
      isRead: false
    };

    setNotifications((prev) => [docNotif, ...prev]);
    showToast(`Appointment confirmed with ${aptData.doctorName}!`, 'success');
    return newApt;
  };

  // Update Appointment Status
  const updateAppointmentStatus = (
    id: string,
    status: Appointment['status'],
    clinicalNotes?: string,
    prescriptionId?: string
  ) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id
          ? {
              ...apt,
              status,
              ...(clinicalNotes ? { clinicalNotes } : {}),
              ...(prescriptionId ? { prescriptionId } : {})
            }
          : apt
      )
    );
    showToast(`Appointment status updated to ${status}.`, 'info');
  };

  // Doctor issues prescription
  const issueDoctorPrescription = (
    rxData: Omit<Prescription, 'id' | 'createdAt' | 'prescriptionNumber' | 'status' | 'source'>
  ): Prescription => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newRx: Prescription = {
      ...rxData,
      id: `rx-${Date.now().toString().slice(-6)}`,
      prescriptionNumber: `RX-BPL-2026-${randomNum}`,
      status: 'verified',
      source: 'digital_doctor_issued',
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };

    setPrescriptions((prev) => [newRx, ...prev]);

    // Send notification to patient
    const patNotif: PlatformNotification = {
      id: `notif-${Date.now()}`,
      recipientUserId: rxData.patientId,
      recipientRole: 'patient',
      title: 'Digital Prescription Issued',
      message: `${rxData.doctorName} issued your prescription (${newRx.prescriptionNumber}). Available in your Prescription Vault!`,
      type: 'prescription',
      linkToModule: 'prescriptions',
      timestamp: 'Just now',
      isRead: false
    };

    setNotifications((prev) => [patNotif, ...prev]);
    showToast(`Prescription ${newRx.prescriptionNumber} generated & sent to patient vault!`, 'success');
    return newRx;
  };

  // Patient uploads prescription (with OCR simulation)
  const uploadPatientPrescription = (
    rx: Partial<Prescription> & { fileName?: string }
  ): Prescription => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newRx: Prescription = {
      id: `rx-up-${Date.now().toString().slice(-6)}`,
      prescriptionNumber: `RX-UPL-${randomNum}`,
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientAge: 26,
      patientGender: 'Female',
      doctorId: rx.doctorId || 'doc-external',
      doctorName: rx.doctorName || 'Dr. K. S. Saxena, MD',
      doctorQualification: rx.doctorQualification || 'MBBS, MD (Physician)',
      doctorRegistrationNumber: rx.doctorRegistrationNumber || 'MPMC/2012/90214',
      clinicHospitalName: rx.clinicHospitalName || 'District Civil Dispensary, Bhopal',
      date: rx.date || new Date().toISOString().split('T')[0],
      diagnosis: rx.diagnosis || 'Upper Respiratory Tract Infection / Pharyngitis',
      medicines: rx.medicines || [
        {
          medicineName: 'Augmentin 625 Duo',
          genericName: 'Amoxicillin + Clavulanic Acid',
          dosage: '625 mg',
          frequency: '1-0-1',
          duration: '5 Days',
          specialInstructions: 'After food'
        },
        {
          medicineName: 'Dolo 650 Tablet',
          genericName: 'Paracetamol 650mg',
          dosage: '650 mg',
          frequency: 'SOS for fever',
          duration: '3 Days',
          specialInstructions: 'Max 3 tablets/day'
        }
      ],
      adviceAndDiet: rx.adviceAndDiet || 'Steam inhalation. Hydration. Follow up in 5 days.',
      status: 'pending_review',
      source: 'patient_uploaded',
      uploadedFileUrl: rx.uploadedFileUrl || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
      ocrExtractedText: 'Simulated OCR Extracted: Dr. K. S. Saxena, Reg # MPMC/2012/90214. Rx: Augmentin 625mg 1-0-1 x 5d; Tab Dolo 650mg SOS.',
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };

    setPrescriptions((prev) => [newRx, ...prev]);
    showToast(`Prescription uploaded successfully! Simulated OCR extracted 2 medicines.`, 'success');
    return newRx;
  };

  // Verify prescription (pharmacist or admin)
  const verifyPrescription = (id: string, status: Prescription['status'], pharmacistName?: string) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === id
          ? {
              ...rx,
              status,
              ...(pharmacistName ? { verifiedByPharmacist: pharmacistName } : {})
            }
          : rx
      )
    );
    showToast(`Prescription marked as ${status}.`, 'info');
  };

  // Create medicine order
  const createMedicineOrder = (
    orderData: Omit<MedicineOrder, 'id' | 'createdAt' | 'updatedAt' | 'orderNumber' | 'status'>
  ): MedicineOrder => {
    const orderNum = `ORD-RAAH-2026-${Math.floor(5100 + Math.random() * 8900)}`;
    const newOrder: MedicineOrder = {
      ...orderData,
      id: `ord-${Date.now().toString().slice(-6)}`,
      orderNumber: orderNum,
      status: 'submitted',
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      updatedAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Send notification to pharmacy
    const pharmNotif: PlatformNotification = {
      id: `notif-${Date.now()}`,
      recipientUserId: orderData.pharmacyId,
      recipientRole: 'pharmacy',
      title: 'Incoming Medicine Order',
      message: `New order ${orderNum} received from ${orderData.patientName} (${orderData.items.length} items, ₹${orderData.totalAmount}).`,
      type: 'order',
      linkToModule: 'pharmacy-dashboard',
      timestamp: 'Just now',
      isRead: false
    };

    setNotifications((prev) => [pharmNotif, ...prev]);
    showToast(`Order ${orderNum} placed with ${orderData.pharmacyName}!`, 'success');
    return newOrder;
  };

  // Pharmacy updates order status
  const updateOrderStatus = (id: string, status: MedicineOrder['status'], notes?: string) => {
    let orderTarget: MedicineOrder | undefined;

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === id) {
          orderTarget = ord;
          return {
            ...ord,
            status,
            ...(notes ? { pharmacyNotes: notes } : {}),
            updatedAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
          };
        }
        return ord;
      })
    );

    if (orderTarget) {
      // Notify patient of progress
      const patNotif: PlatformNotification = {
        id: `notif-${Date.now()}`,
        recipientUserId: orderTarget.patientId,
        recipientRole: 'patient',
        title: `Order Status Update: ${status.replace(/_/g, ' ').toUpperCase()}`,
        message: `Your medicine order ${orderTarget.orderNumber} is now: ${status.replace(/_/g, ' ')}. ${notes || ''}`,
        type: 'order',
        linkToModule: 'medicines',
        timestamp: 'Just now',
        isRead: false
      };
      setNotifications((prev) => [patNotif, ...prev]);
    }

    showToast(`Order status updated to: ${status.replace(/_/g, ' ')}`, 'info');
  };

  // Pharmacy stock inventory manager
  const updateMedicineStock = (pharmacyId: string, medicineId: string, inStock: boolean, stockQuantity: number) => {
    setInventory((prev) => {
      const exists = prev.find((item) => item.pharmacyId === pharmacyId && item.medicineId === medicineId);
      if (exists) {
        return prev.map((item) =>
          item.pharmacyId === pharmacyId && item.medicineId === medicineId
            ? { ...item, inStock, stockQuantity, lastUpdated: 'Just now' }
            : item
        );
      } else {
        const med = medicines.find((m) => m.id === medicineId);
        return [
          ...prev,
          {
            pharmacyId,
            medicineId,
            inStock,
            stockQuantity,
            price: med ? med.unitPrice : 50,
            lastUpdated: 'Just now'
          }
        ];
      }
    });
    showToast('Pharmacy inventory updated successfully!', 'success');
  };

  // Maternal care ANC visit updater
  const updateAncVisit = (visitId: string, completed: boolean, notes?: string, bp?: string, hb?: string) => {
    setMaternalRecord((prev) => ({
      ...prev,
      ancVisits: prev.ancVisits.map((v) =>
        v.id === visitId
          ? {
              ...v,
              status: completed ? 'completed' : 'scheduled',
              dateCompleted: completed ? new Date().toISOString().split('T')[0] : undefined,
              ...(notes ? { notes } : {}),
              ...(bp ? { bp } : {}),
              ...(hb ? { hemoglobinLevel: hb } : {})
            }
          : v
      )
    }));
    showToast(`ANC Visit ${completed ? 'marked completed' : 'updated'}.`, 'success');
  };

  // Child immunization tracker
  const toggleChildVaccination = (vaccineId: string, completed: boolean, administeredDate?: string) => {
    setChildRecord((prev) => ({
      ...prev,
      vaccinations: prev.vaccinations.map((vx) =>
        vx.id === vaccineId
          ? {
              ...vx,
              completed,
              administeredDate: completed ? (administeredDate || new Date().toISOString().split('T')[0]) : undefined,
              administeredAt: completed ? 'Shahpura Urban PHC' : undefined
            }
          : vx
      )
    }));
    showToast(`Vaccination status updated!`, 'success');
  };

  // Submit Provider Verification Application
  const submitProviderApplication = (
    appData: Omit<ProviderVerificationApplication, 'id' | 'submittedAt' | 'status'>
  ) => {
    const newApp: ProviderVerificationApplication = {
      ...appData,
      id: `app-${Date.now().toString().slice(-5)}`,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setVerificationApps((prev) => [newApp, ...prev]);

    // Notify Administrator
    const adminNotif: PlatformNotification = {
      id: `notif-${Date.now()}`,
      recipientUserId: 'user-admin-1',
      recipientRole: 'admin',
      title: 'New Verification Application Submitted',
      message: `${appData.applicantName} (${appData.providerType}) submitted credentials for administrative verification.`,
      type: 'verification',
      linkToModule: 'admin-dashboard',
      timestamp: 'Just now',
      isRead: false
    };

    setNotifications((prev) => [adminNotif, ...prev]);
    showToast('Verification application submitted! Administrator will review credentials.', 'success');
  };

  // Admin reviews provider application
  const reviewVerificationApplication = (appId: string, status: VerificationStatus, adminNotes?: string) => {
    let appTarget: ProviderVerificationApplication | undefined;

    setVerificationApps((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          appTarget = app;
          return {
            ...app,
            status,
            ...(adminNotes ? { adminReviewNotes: adminNotes } : {})
          };
        }
        return app;
      })
    );

    // If approved, update matching Doctor / Pharmacy / Hospital verification status in their master list!
    if (appTarget && status === 'verified') {
      if (appTarget.providerType === 'doctor') {
        setDoctors((prev) =>
          prev.map((doc) =>
            doc.name.toLowerCase().includes(appTarget!.applicantName.toLowerCase()) ||
            doc.councilRegistrationNumber === appTarget!.registrationNumber
              ? { ...doc, verificationStatus: 'verified', verificationDate: new Date().toISOString().split('T')[0] }
              : doc
          )
        );
      } else if (appTarget.providerType === 'pharmacy') {
        setPharmacies((prev) =>
          prev.map((pharm) =>
            pharm.name.toLowerCase().includes(appTarget!.applicantName.toLowerCase())
              ? { ...pharm, verificationStatus: 'verified' }
              : pharm
          )
        );
      } else if (appTarget.providerType === 'hospital') {
        setHospitals((prev) =>
          prev.map((hosp) =>
            hosp.name.toLowerCase().includes(appTarget!.applicantName.toLowerCase())
              ? { ...hosp, verificationStatus: 'verified' }
              : hosp
          )
        );
      }
    }

    showToast(`Application #${appId} marked as ${status.toUpperCase()}!`, 'success');
  };

  // Health alerts
  const createHealthAlert = (alertData: Omit<HealthAlert, 'id' | 'active'>) => {
    const newAlert: HealthAlert = {
      ...alertData,
      id: `alert-${Date.now().toString().slice(-4)}`,
      active: true
    };
    setHealthAlerts((prev) => [newAlert, ...prev]);
    showToast('New community health alert broadcasted!', 'warning');
  };

  const toggleAlertStatus = (alertId: string) => {
    setHealthAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, active: !a.active } : a))
    );
    showToast('Alert status toggled.', 'info');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  // Switch active serious condition on saved medical history
  const setActiveSeriousCondition = (conditionId: string) => {
    setPatientMedicalHistory((prev) => ({
      ...prev,
      activeConditionId: conditionId
    }));
  };

  // One-click priority consultation & medical service using stored old patient data
  const triggerOneClickUrgentCare = (options?: {
    conditionId?: string;
    serviceMode?: UrgentCareDispatch['serviceMode'];
  }): UrgentCareDispatch => {
    const patientProfile = currentUser.role === 'patient' ? currentUser : DEMO_USERS.patient;
    const chosenConditionId = options?.conditionId || patientMedicalHistory.activeConditionId;
    const condition =
      patientMedicalHistory.seriousConditions.find((c) => c.id === chosenConditionId) ||
      patientMedicalHistory.seriousConditions[0];

    if (options?.conditionId && options.conditionId !== patientMedicalHistory.activeConditionId) {
      setPatientMedicalHistory((prev) => ({ ...prev, activeConditionId: condition.id }));
    }

    const serviceMode: UrgentCareDispatch['serviceMode'] = options?.serviceMode || 'priority_teleconsult';

    const matchedDoctor =
      doctors.find((d) => d.id === condition.primaryDoctorId && d.verificationStatus === 'verified') ||
      doctors.find((d) => d.verificationStatus === 'verified') ||
      doctors[0];

    const matchedHospital =
      hospitals.find((h) => h.id === condition.emergencyHospitalId) || hospitals[0];

    const patientPrescriptions = prescriptions.filter((p) => p.patientId === patientProfile.id);
    const rxNumbers = patientPrescriptions.map((p) => p.prescriptionNumber);

    const lastVitalsStr = `BP ${patientMedicalHistory.lastVitals.bloodPressure} | SpO2 ${patientMedicalHistory.lastVitals.spo2} | Pulse ${patientMedicalHistory.lastVitals.pulseRate} | Temp ${patientMedicalHistory.lastVitals.temperature}`;
    const addressStr = `${patientProfile.location.area}, ${patientProfile.location.city}, ${patientProfile.location.state}${
      patientProfile.location.pincode ? ` - ${patientProfile.location.pincode}` : ''
    }`;

    const fullHistorySummary = `[1-CLICK PRIORITY CARE - SAVED MEDICAL RECORD] Condition: ${condition.conditionName} (${condition.severity}). Summary: ${condition.clinicalSummary} Allergies: ${patientMedicalHistory.allergies.join(', ')}. Blood Group: ${patientMedicalHistory.bloodGroup}. Current Meds: ${condition.currentMedications.join(', ')}. Last Vitals (${patientMedicalHistory.lastVitals.recordedAt}): ${lastVitalsStr}. Prior Rx: ${rxNumbers.join(', ') || 'On file'}.`;

    const todayStr = new Date().toISOString().split('T')[0];
    const aptId = `apt-urgent-${Date.now().toString().slice(-4)}`;
    const newApt: Appointment = {
      id: aptId,
      patientId: patientProfile.id,
      patientName: patientProfile.name,
      patientPhone: patientProfile.phone,
      doctorId: matchedDoctor.id,
      doctorName: matchedDoctor.name,
      doctorSpecialty: matchedDoctor.specialty,
      hospitalName: matchedHospital.name,
      appointmentDate: todayStr,
      appointmentTime: 'Immediate (Priority Care)',
      consultationMode: 'video',
      reasonForVisit: `[URGENT 1-CLICK] ${condition.conditionName} — Patient unable to fill manual forms; auto-routed from saved medical records.`,
      symptomsSummary: fullHistorySummary,
      status: 'confirmed',
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      clinicalNotes: `Verified Council Reg: ${matchedDoctor.councilRegistrationNumber}. Allergies: ${patientMedicalHistory.allergies.join(', ')}.`,
      prescriptionId: patientPrescriptions[0]?.id
    };

    setAppointments((prev) => [newApt, ...prev]);

    const dispatchStatus: UrgentCareDispatch['status'] =
      serviceMode === 'ambulance_dispatch'
        ? 'ambulance_dispatched'
        : serviceMode === 'home_paramedic'
        ? 'home_team_en_route'
        : 'consult_ready';

    const newDispatch: UrgentCareDispatch = {
      id: `uc-${Date.now().toString().slice(-5)}`,
      requestCode: `SOS-RAAH-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: patientProfile.id,
      patientName: patientProfile.name,
      patientPhone: patientProfile.phone,
      address: addressStr,
      conditionId: condition.id,
      conditionName: condition.conditionName,
      severity: condition.severity,
      matchedDoctorId: matchedDoctor.id,
      matchedDoctorName: matchedDoctor.name,
      matchedDoctorSpecialty: matchedDoctor.specialty,
      doctorRegistrationNumber: matchedDoctor.councilRegistrationNumber,
      hospitalId: matchedHospital.id,
      hospitalName: matchedHospital.name,
      serviceMode,
      appointmentId: aptId,
      attachedHistorySummary: condition.clinicalSummary,
      attachedPrescriptionNumbers: rxNumbers,
      allergies: patientMedicalHistory.allergies,
      bloodGroup: patientMedicalHistory.bloodGroup,
      lastVitalsSummary: lastVitalsStr,
      status: dispatchStatus,
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })
    };

    setUrgentDispatches((prev) => [newDispatch, ...prev]);
    setActiveUrgentDispatch(newDispatch);
    setShowOneClickCareModal(true);

    // Priority notifications to Doctor and Hospital portals
    const docNotif: PlatformNotification = {
      id: `notif-doc-${Date.now()}`,
      recipientUserId: matchedDoctor.id,
      recipientRole: 'doctor',
      title: `URGENT 1-Click Consult: ${patientProfile.name}`,
      message: `${condition.conditionName} (${condition.severity}). Saved medical records & allergies auto-attached. Immediate consultation confirmed.`,
      type: 'emergency',
      linkToModule: 'doctor-dashboard',
      timestamp: 'Just now',
      isRead: false
    };

    const hospNotif: PlatformNotification = {
      id: `notif-hosp-${Date.now() + 1}`,
      recipientUserId: matchedHospital.id,
      recipientRole: 'hospital',
      title: `Priority Patient Alert (${newDispatch.requestCode})`,
      message: `${patientProfile.name} activated 1-Click Urgent Care for ${condition.conditionName}. Blood Group: ${patientMedicalHistory.bloodGroup}.`,
      type: 'emergency',
      linkToModule: 'hospital-dashboard',
      timestamp: 'Just now',
      isRead: false
    };

    setNotifications((prev) => [docNotif, hospNotif, ...prev]);
    showToast(
      `Priority care activated with ${matchedDoctor.name} using your saved medical records!`,
      'success'
    );

    return newDispatch;
  };

  // Switch active serious condition on an open urgent care session without duplicating appointments
  const switchUrgentCareCondition = (dispatchId: string, conditionId: string) => {
    const condition =
      patientMedicalHistory.seriousConditions.find((c) => c.id === conditionId) ||
      patientMedicalHistory.seriousConditions[0];

    setPatientMedicalHistory((prev) => ({ ...prev, activeConditionId: condition.id }));

    const matchedDoctor =
      doctors.find((d) => d.id === condition.primaryDoctorId && d.verificationStatus === 'verified') ||
      doctors.find((d) => d.verificationStatus === 'verified') ||
      doctors[0];

    const matchedHospital =
      hospitals.find((h) => h.id === condition.emergencyHospitalId) || hospitals[0];

    const existingDispatch = urgentDispatches.find((d) => d.id === dispatchId) || activeUrgentDispatch;
    const linkedAptId = existingDispatch?.appointmentId || '';

    setUrgentDispatches((prev) =>
      prev.map((d) => {
        if (d.id !== dispatchId) return d;
        return {
          ...d,
          conditionId: condition.id,
          conditionName: condition.conditionName,
          severity: condition.severity,
          matchedDoctorId: matchedDoctor.id,
          matchedDoctorName: matchedDoctor.name,
          matchedDoctorSpecialty: matchedDoctor.specialty,
          doctorRegistrationNumber: matchedDoctor.councilRegistrationNumber,
          hospitalId: matchedHospital.id,
          hospitalName: matchedHospital.name,
          attachedHistorySummary: condition.clinicalSummary
        };
      })
    );

    setActiveUrgentDispatch((prev) =>
      prev && prev.id === dispatchId
        ? {
            ...prev,
            conditionId: condition.id,
            conditionName: condition.conditionName,
            severity: condition.severity,
            matchedDoctorId: matchedDoctor.id,
            matchedDoctorName: matchedDoctor.name,
            matchedDoctorSpecialty: matchedDoctor.specialty,
            doctorRegistrationNumber: matchedDoctor.councilRegistrationNumber,
            hospitalId: matchedHospital.id,
            hospitalName: matchedHospital.name,
            attachedHistorySummary: condition.clinicalSummary
          }
        : prev
    );

    if (linkedAptId) {
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === linkedAptId
            ? {
                ...apt,
                doctorId: matchedDoctor.id,
                doctorName: matchedDoctor.name,
                doctorSpecialty: matchedDoctor.specialty,
                hospitalName: matchedHospital.name,
                reasonForVisit: `[URGENT 1-CLICK] ${condition.conditionName} — Patient unable to fill manual forms; auto-routed from saved medical records.`
              }
            : apt
        )
      );
    }

    showToast(`Re-routed priority care to ${matchedDoctor.name} (${matchedDoctor.specialty})`, 'info');
  };

  // Upgrade or change service mode during an active 1-click urgent session (e.g., request ambulance or home paramedic)
  const upgradeDispatchServiceMode = (
    dispatchId: string,
    serviceMode: UrgentCareDispatch['serviceMode']
  ) => {
    const newStatus: UrgentCareDispatch['status'] =
      serviceMode === 'ambulance_dispatch'
        ? 'ambulance_dispatched'
        : serviceMode === 'home_paramedic'
        ? 'home_team_en_route'
        : 'consult_ready';

    let target: UrgentCareDispatch | undefined;

    setUrgentDispatches((prev) =>
      prev.map((d) => {
        if (d.id === dispatchId) {
          target = { ...d, serviceMode, status: newStatus };
          return target;
        }
        return d;
      })
    );

    setActiveUrgentDispatch((prev) =>
      prev && prev.id === dispatchId ? { ...prev, serviceMode, status: newStatus } : prev
    );

    if (target) {
      const label =
        serviceMode === 'ambulance_dispatch'
          ? '108 Emergency Ambulance Dispatched'
          : serviceMode === 'home_paramedic'
          ? 'Home Medical Team / Paramedic Dispatched'
          : 'Priority Tele-Consult Ready';

      const hospAlert: PlatformNotification = {
        id: `notif-upg-${Date.now()}`,
        recipientUserId: target.hospitalId,
        recipientRole: 'hospital',
        title: `${label} (${target.requestCode})`,
        message: `Dispatch requested for ${target.patientName} at ${target.address}. Condition: ${target.conditionName}.`,
        type: 'emergency',
        linkToModule: 'hospital-dashboard',
        timestamp: 'Just now',
        isRead: false
      };
      setNotifications((prev) => [hospAlert, ...prev]);
      showToast(`${label} to ${target.address}!`, 'warning');
    }
  };

  // Reset demo data to pristine state
  const resetAllDemoData = () => {
    localStorage.clear();
    setCurrentUser(DEMO_USERS.patient);
    setSelectedLocation('Bhopal (All Zones)');
    setDoctors(INITIAL_DOCTORS);
    setHospitals(INITIAL_HOSPITALS);
    setPharmacies(INITIAL_PHARMACIES);
    setInventory(INITIAL_INVENTORY);
    setAppointments(INITIAL_APPOINTMENTS);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    setOrders(INITIAL_ORDERS);
    setMaternalRecord(INITIAL_MATERNAL_RECORD);
    setChildRecord(INITIAL_CHILD_RECORD);
    setHealthAlerts(INITIAL_HEALTH_ALERTS);
    setVerificationApps(INITIAL_VERIFICATION_APPLICATIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setPatientMedicalHistory(INITIAL_PATIENT_MEDICAL_HISTORY);
    setUrgentDispatches([]);
    setActiveUrgentDispatch(null);
    setShowOneClickCareModal(false);
    showToast('All demonstration data has been reset to default state.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchRole,
        selectedLocation,
        setSelectedLocation,
        doctors,
        hospitals,
        pharmacies,
        medicines,
        inventory,
        appointments,
        prescriptions,
        orders,
        maternalRecord,
        childRecord,
        emergencyFacilities,
        healthAlerts,
        verificationApps,
        notifications,
        patientMedicalHistory,
        urgentDispatches,
        activeUrgentDispatch,
        setActiveUrgentDispatch,
        showOneClickCareModal,
        setShowOneClickCareModal,
        toasts,
        showToast,
        dismissToast,
        createAppointment,
        updateAppointmentStatus,
        issueDoctorPrescription,
        uploadPatientPrescription,
        verifyPrescription,
        createMedicineOrder,
        updateOrderStatus,
        updateMedicineStock,
        updateAncVisit,
        toggleChildVaccination,
        submitProviderApplication,
        reviewVerificationApplication,
        createHealthAlert,
        toggleAlertStatus,
        markNotificationRead,
        setActiveSeriousCondition,
        triggerOneClickUrgentCare,
        switchUrgentCareCondition,
        upgradeDispatchServiceMode,
        resetAllDemoData,
        guidedStep,
        setGuidedStep,
        showGuidedTour,
        setShowGuidedTour
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
