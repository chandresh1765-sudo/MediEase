export type UserRole = 'patient' | 'doctor' | 'hospital' | 'pharmacy' | 'admin';

export type VerificationStatus = 'verified' | 'pending' | 'rejected' | 'more_info_needed';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  location: {
    city: string;
    area: string;
    state: string;
    district?: string;
    pincode?: string;
  };
  avatar?: string;
  organizationId?: string; // for doctor, hospital, pharmacy
}

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  specialty: string;
  qualification: string;
  experienceYears: number;
  councilRegistrationNumber: string;
  registrationAuthority: string; // e.g. MP Medical Council / NMC
  hospitalAffiliation: string;
  hospitalId?: string;
  verificationStatus: VerificationStatus;
  verificationDate?: string;
  verificationDocUrl?: string;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  bio: string;
  location: {
    city: string;
    area: string;
    state: string;
    distanceKm: number;
  };
  consultationModes: ('in_person' | 'video' | 'audio')[];
  availableDays: string[];
  timeSlots: string[];
}

export interface Hospital {
  id: string;
  name: string;
  type: 'District Hospital' | 'Community Health Centre (CHC)' | 'Primary Health Centre (PHC)' | 'Multi-Specialty Hospital' | 'Maternity & Child Hospital';
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  contactPhone: string;
  emergencyNumber: string;
  ambulanceAvailable: boolean;
  emergency24x7: boolean;
  icuBedsAvailable: number;
  totalBeds: number;
  verificationStatus: VerificationStatus;
  accreditation: string;
  departments: string[];
  distanceKm: number;
  image: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  licenseNumber: string;
  licenseAuthority: string;
  ownerName: string;
  address: string;
  area: string;
  city: string;
  phone: string;
  timings: string;
  verificationStatus: VerificationStatus;
  deliveryAvailable: boolean;
  rating: number;
  distanceKm: number;
  lastStockUpdate: string;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: 'Antibiotic' | 'Analgesic' | 'Antipyretic' | 'Antidiabetic' | 'Antihypertensive' | 'Maternal Care' | 'Respiratory' | 'GI & Antacid' | 'Pediatric' | 'Emergency';
  form: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Ointment' | 'Sachet' | 'Drops';
  strength: string;
  manufacturer: string;
  unitPrice: number;
  requiresPrescription: boolean;
  scheduleH: boolean;
  dosageInstructions: string;
  description: string;
}

export interface PharmacyInventoryItem {
  pharmacyId: string;
  medicineId: string;
  inStock: boolean;
  stockQuantity: number;
  price: number;
  lastUpdated: string;
}

export interface SymptomAssessmentInput {
  age: number;
  gender: 'male' | 'female' | 'other';
  duration: 'less_than_24h' | '1_to_3_days' | '4_to_7_days' | '1_to_2_weeks' | 'more_than_2_weeks';
  severity: 'mild' | 'moderate' | 'severe' | 'critical';
  selectedSymptoms: string[];
  warningSigns: string[];
  additionalNotes: string;
  preExistingConditions: string[];
}

export interface AssessmentResult {
  riskLevel: 'Emergency' | 'Urgent' | 'Moderate' | 'Mild';
  riskScore: number; // 1-100
  summary: string;
  possibleConditions: {
    condition: string;
    likelihood: 'High' | 'Medium' | 'Low';
    description: string;
  }[];
  recommendedSpecialist: string;
  suggestedAction: string;
  immediateGuidance: string[];
  urgentWarning?: string;
  questionsForDoctor: string[];
  matchedDoctors: Doctor[];
  isSimulatedAI: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospitalName?: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationMode: 'in_person' | 'video' | 'audio';
  reasonForVisit: string;
  symptomsSummary?: string;
  status: 'requested' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  clinicalNotes?: string;
  prescriptionId?: string;
}

export interface PrescribedMedicine {
  medicineName: string;
  genericName: string;
  dosage: string;
  frequency: string; // e.g. "1-0-1 (After Food)"
  duration: string; // e.g. "5 days"
  specialInstructions: string;
}

export interface Prescription {
  id: string;
  prescriptionNumber: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorId: string;
  doctorName: string;
  doctorQualification: string;
  doctorRegistrationNumber: string;
  clinicHospitalName: string;
  date: string;
  diagnosis: string;
  vitals?: {
    bloodPressure?: string;
    temperature?: string;
    pulseRate?: string;
    spo2?: string;
  };
  medicines: PrescribedMedicine[];
  adviceAndDiet: string;
  followUpDate?: string;
  status: 'submitted' | 'pending_review' | 'verified' | 'rejected';
  source: 'digital_doctor_issued' | 'patient_uploaded';
  uploadedFileUrl?: string;
  ocrExtractedText?: string;
  verifiedByPharmacist?: string;
  createdAt: string;
}

export interface MedicineOrderItem {
  medicineId: string;
  medicineName: string;
  genericName: string;
  quantity: number;
  unitPrice: number;
  dosage?: string;
}

export interface MedicineOrder {
  id: string;
  orderNumber: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  deliveryAddress: string;
  deliveryType: 'pickup' | 'home_delivery';
  pharmacyId: string;
  pharmacyName: string;
  prescriptionId?: string;
  prescriptionRequired: boolean;
  items: MedicineOrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: 'submitted' | 'verified_by_pharmacy' | 'preparing' | 'ready_for_pickup' | 'out_for_delivery' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  pharmacyNotes?: string;
}

export interface MaternalHealthRecord {
  id: string;
  patientId: string;
  motherName: string;
  age: number;
  bloodGroup: string;
  gravida: number; // pregnancy count
  parity: number;  // delivery count
  lmpDate: string; // Last menstrual period
  eddDate: string; // Expected delivery date
  gestationalAgeWeeks: number;
  currentTrimester: 1 | 2 | 3;
  assignedAshaWorker: {
    name: string;
    phone: string;
    subCentre: string;
  };
  ancVisits: {
    id: string;
    visitNumber: number;
    recommendedWeek: string;
    status: 'completed' | 'scheduled' | 'overdue';
    dateCompleted?: string;
    scheduledDate?: string;
    hemoglobinLevel?: string;
    weightKg?: number;
    bp?: string;
    notes?: string;
  }[];
  tetanusInjections: {
    dose1: boolean;
    dose2: boolean;
    booster: boolean;
  };
  ironFolicAcidTabletsGiven: number;
  highRiskFlags: string[];
}

export interface ChildVaccinationItem {
  id: string;
  vaccineName: string;
  dueAgeText: string;
  protectsAgainst: string;
  completed: boolean;
  administeredDate?: string;
  administeredAt?: string;
  batchNumber?: string;
}

export interface ChildHealthRecord {
  id: string;
  patientId: string;
  childName: string;
  dob: string;
  gender: 'male' | 'female';
  birthWeightKg: number;
  currentWeightKg: number;
  assignedAshaWorker: string;
  vaccinations: ChildVaccinationItem[];
}

export interface EmergencyFacility {
  id: string;
  name: string;
  type: string;
  address: string;
  city: string;
  phone: string;
  emergencyHelpline: string;
  distanceKm: number;
  hasTraumaCare24x7: boolean;
  hasBloodBank: boolean;
  hasCardiacEmergency: boolean;
  icuBedsFree: number;
  burnUnit: boolean;
}

export interface HealthAlert {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'info';
  region: string;
  category: 'Epidemic' | 'Vector-Borne' | 'Maternal Advisory' | 'Weather & Heat' | 'Immunization Drive';
  date: string;
  message: string;
  advisorySteps: string[];
  issuedBy: string;
  active: boolean;
}

export interface ProviderVerificationApplication {
  id: string;
  providerType: 'doctor' | 'hospital' | 'pharmacy';
  applicantName: string;
  registrationNumber: string;
  authority: string;
  qualificationOrLicense: string;
  address: string;
  city: string;
  contactEmail: string;
  contactPhone: string;
  submittedAt: string;
  status: VerificationStatus;
  adminReviewNotes?: string;
  documents: {
    docType: string;
    fileName: string;
    fileSize: string;
    url: string;
  }[];
}

export interface PlatformNotification {
  id: string;
  recipientUserId: string;
  recipientRole: UserRole;
  title: string;
  message: string;
  type: 'appointment' | 'prescription' | 'order' | 'verification' | 'emergency' | 'health_alert';
  linkToModule?: string;
  timestamp: string;
  isRead: boolean;
}

export interface SeriousConditionRecord {
  id: string;
  conditionName: string;
  icdCode?: string;
  severity: 'Critical' | 'High-Risk Chronic' | 'Moderate Chronic';
  diagnosedDate: string;
  recommendedSpecialty: string;
  primaryDoctorId: string;
  emergencyHospitalId: string;
  clinicalSummary: string;
  currentMedications: string[];
  warningProtocol: string;
}

export interface PatientMedicalHistory {
  patientId: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  bloodGroup: string;
  allergies: string[];
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  lastVitals: {
    bloodPressure: string;
    spo2: string;
    pulseRate: string;
    temperature: string;
    recordedAt: string;
  };
  seriousConditions: SeriousConditionRecord[];
  activeConditionId: string;
}

export interface UrgentCareDispatch {
  id: string;
  requestCode: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  address: string;
  conditionId: string;
  conditionName: string;
  severity: SeriousConditionRecord['severity'];
  matchedDoctorId: string;
  matchedDoctorName: string;
  matchedDoctorSpecialty: string;
  doctorRegistrationNumber: string;
  hospitalId: string;
  hospitalName: string;
  serviceMode: 'priority_teleconsult' | 'ambulance_dispatch' | 'home_paramedic';
  appointmentId: string;
  attachedHistorySummary: string;
  attachedPrescriptionNumbers: string[];
  allergies: string[];
  bloodGroup: string;
  lastVitalsSummary: string;
  status: 'consult_ready' | 'ambulance_dispatched' | 'home_team_en_route' | 'completed';
  createdAt: string;
}
