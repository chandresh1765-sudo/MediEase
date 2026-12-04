import {
  User,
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
  PatientMedicalHistory
} from '../types';

export const DEMO_USERS: Record<string, User> = {
  patient: {
    id: 'user-patient-1',
    name: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    role: 'patient',
    phone: '+91 98261 44520',
    location: {
      city: 'Bhopal',
      area: 'Arera Colony / Shahpura',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      pincode: '462016'
    },
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  doctor: {
    id: 'user-doc-1',
    name: 'Dr. Rajesh Verma',
    email: 'dr.rajesh.verma@raahsaathi.org',
    role: 'doctor',
    phone: '+91 94250 88123',
    location: {
      city: 'Bhopal',
      area: 'MP Nagar Zone II',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      pincode: '462011'
    },
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    organizationId: 'doc-1'
  },
  hospital: {
    id: 'user-hosp-1',
    name: 'Bhopal Memorial Community Health Centre',
    email: 'contact@bhopalmemorial-chc.gov.in',
    role: 'hospital',
    phone: '+91 755 2742000',
    location: {
      city: 'Bhopal',
      area: 'Karond Bypass Road',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      pincode: '462038'
    },
    avatar: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=150&auto=format&fit=crop&q=80',
    organizationId: 'hosp-1'
  },
  pharmacy: {
    id: 'user-pharm-1',
    name: 'Sanjeevani Medicos & Care',
    email: 'dispensary@sanjeevanimedicos.in',
    role: 'pharmacy',
    phone: '+91 755 2554312',
    location: {
      city: 'Bhopal',
      area: 'Bittan Market, E-5 Arera Colony',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      pincode: '462016'
    },
    avatar: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=150&auto=format&fit=crop&q=80',
    organizationId: 'pharm-1'
  },
  admin: {
    id: 'user-admin-1',
    name: 'Dr. Alok Mathur',
    email: 'admin.directorate@health.mp.gov.in',
    role: 'admin',
    phone: '+91 755 2551000',
    location: {
      city: 'Bhopal',
      area: 'Satpura Bhawan, Directorate of Health',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      pincode: '462004'
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  }
};

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    userId: 'user-doc-1',
    name: 'Dr. Rajesh Verma',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80',
    specialty: 'Internal Medicine / General Physician',
    qualification: 'MBBS, MD (Medicine) - AIIMS Bhopal',
    experienceYears: 14,
    councilRegistrationNumber: 'MPMC/2010/88341',
    registrationAuthority: 'Madhya Pradesh Medical Council & NMC',
    hospitalAffiliation: 'Bhopal Memorial CHC & Apex Clinic',
    hospitalId: 'hosp-1',
    verificationStatus: 'verified',
    verificationDate: '2024-01-15',
    consultationFee: 350,
    rating: 4.9,
    reviewCount: 142,
    languages: ['Hindi', 'English', 'Bundelkhandi'],
    bio: 'Senior consultant in Internal Medicine with extensive clinical experience treating infectious fevers, seasonal respiratory infections, metabolic diseases, and chronic health conditions in both urban and rural referral camps.',
    location: {
      city: 'Bhopal',
      area: 'MP Nagar Zone II',
      state: 'Madhya Pradesh',
      distanceKm: 2.4
    },
    consultationModes: ['in_person', 'video', 'audio'],
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    timeSlots: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM', '06:00 PM']
  },
  {
    id: 'doc-2',
    userId: 'user-doc-2',
    name: 'Dr. Sunita Deshmukh',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&auto=format&fit=crop&q=80',
    specialty: 'Obstetrics & Gynecology (Maternal Health)',
    qualification: 'MBBS, MS (OBG), DGO',
    experienceYears: 16,
    councilRegistrationNumber: 'MPMC/2008/54219',
    registrationAuthority: 'Madhya Pradesh Medical Council',
    hospitalAffiliation: 'Sultania Zanana Hospital & Mother Care Centre',
    hospitalId: 'hosp-2',
    verificationStatus: 'verified',
    verificationDate: '2024-02-10',
    consultationFee: 400,
    rating: 4.95,
    reviewCount: 215,
    languages: ['Hindi', 'English'],
    bio: 'Specialist in high-risk pregnancies, antenatal care protocols, rural maternal wellness, and reproductive health. Actively collaborates with district ASHA networks.',
    location: {
      city: 'Bhopal',
      area: 'Royal Market / Peer Gate',
      state: 'Madhya Pradesh',
      distanceKm: 3.8
    },
    consultationModes: ['in_person', 'video'],
    availableDays: ['Monday', 'Wednesday', 'Thursday', 'Saturday'],
    timeSlots: ['10:00 AM', '11:30 AM', '03:00 PM', '05:00 PM']
  },
  {
    id: 'doc-3',
    userId: 'user-doc-3',
    name: 'Dr. Amitav Sen',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&auto=format&fit=crop&q=80',
    specialty: 'Pediatrics & Child Immunization',
    qualification: 'MBBS, DCH, MD (Pediatrics)',
    experienceYears: 11,
    councilRegistrationNumber: 'MPMC/2013/76290',
    registrationAuthority: 'Madhya Pradesh Medical Council',
    hospitalAffiliation: 'Shishu Kalyan Children Hospital',
    verificationStatus: 'verified',
    verificationDate: '2024-03-01',
    consultationFee: 300,
    rating: 4.85,
    reviewCount: 98,
    languages: ['Hindi', 'English'],
    bio: 'Pediatric care expert focused on newborn screening, national immunization schedules, malnutrition management, and seasonal viral infections in infants.',
    location: {
      city: 'Bhopal',
      area: 'Kolar Road',
      state: 'Madhya Pradesh',
      distanceKm: 4.5
    },
    consultationModes: ['in_person', 'video', 'audio'],
    availableDays: ['Tuesday', 'Thursday', 'Friday', 'Sunday'],
    timeSlots: ['10:00 AM', '12:00 PM', '04:30 PM', '06:30 PM']
  },
  {
    id: 'doc-4',
    userId: 'user-doc-4',
    name: 'Dr. Preeti Chouhan',
    avatar: 'https://images.unsplash.com/photo-1594824813576-96b610c30950?w=200&auto=format&fit=crop&q=80',
    specialty: 'Pulmonology & Chest Medicine',
    qualification: 'MBBS, DTCD, DNB (Respiratory Medicine)',
    experienceYears: 9,
    councilRegistrationNumber: 'MPMC/2015/99201',
    registrationAuthority: 'Madhya Pradesh Medical Council',
    hospitalAffiliation: 'Hamidia District Hospital Referral Wing',
    hospitalId: 'hosp-3',
    verificationStatus: 'verified',
    verificationDate: '2024-04-18',
    consultationFee: 400,
    rating: 4.8,
    reviewCount: 76,
    languages: ['Hindi', 'English'],
    bio: 'Dedicated pulmonologist treating chronic asthma, COPD, pneumonia, acute broncho-spasms, and post-viral prolonged cough syndromes.',
    location: {
      city: 'Bhopal',
      area: 'Shahjahanabad',
      state: 'Madhya Pradesh',
      distanceKm: 5.1
    },
    consultationModes: ['in_person', 'video'],
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    timeSlots: ['11:00 AM', '01:00 PM', '03:30 PM', '05:30 PM']
  },
  {
    id: 'doc-5',
    userId: 'user-doc-5',
    name: 'Dr. Vivek Malviya',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&auto=format&fit=crop&q=80',
    specialty: 'Cardiology & Emergency Critical Care',
    qualification: 'MBBS, MD, DM (Cardiology)',
    experienceYears: 18,
    councilRegistrationNumber: 'MPMC/2006/41029',
    registrationAuthority: 'Madhya Pradesh Medical Council',
    hospitalAffiliation: 'Bhopal Heart & Trauma Super-Specialty',
    verificationStatus: 'verified',
    verificationDate: '2023-11-20',
    consultationFee: 600,
    rating: 4.98,
    reviewCount: 310,
    languages: ['Hindi', 'English'],
    bio: 'Chief Interventional Cardiologist. Emergency acute coronary syndromic management, heart failure evaluation, and hypertensive crisis care.',
    location: {
      city: 'Bhopal',
      area: 'Hoshangabad Road',
      state: 'Madhya Pradesh',
      distanceKm: 6.2
    },
    consultationModes: ['in_person', 'video'],
    availableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['09:00 AM', '11:00 AM', '03:00 PM']
  },
  {
    id: 'doc-6',
    userId: 'user-doc-6',
    name: 'Dr. Manoj Patel',
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&auto=format&fit=crop&q=80',
    specialty: 'Rural Community Medicine & Family Practice',
    qualification: 'MBBS, Fellowship in Rural Healthcare',
    experienceYears: 7,
    councilRegistrationNumber: 'MPMC/2017/63214',
    registrationAuthority: 'Madhya Pradesh Medical Council',
    hospitalAffiliation: 'Sehore Community Health Centre Wing',
    verificationStatus: 'pending',
    verificationDate: undefined,
    consultationFee: 200,
    rating: 4.6,
    reviewCount: 34,
    languages: ['Hindi', 'Malwi'],
    bio: 'Serving rural and peri-urban patient populations with primary care, vector-borne disease diagnostics, and maternal immunization guidance.',
    location: {
      city: 'Sehore',
      area: 'Station Road Sehore',
      state: 'Madhya Pradesh',
      distanceKm: 32.0
    },
    consultationModes: ['in_person', 'audio'],
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM']
  }
];

export const INITIAL_HOSPITALS: Hospital[] = [
  {
    id: 'hosp-1',
    name: 'Bhopal Memorial Community Health Centre (CHC)',
    type: 'Community Health Centre (CHC)',
    address: 'Bypass Highway Junction, Karond',
    area: 'Karond',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    pincode: '462038',
    contactPhone: '+91 755 2742000',
    emergencyNumber: '108 / 0755-2742108',
    ambulanceAvailable: true,
    emergency24x7: true,
    icuBedsAvailable: 8,
    totalBeds: 120,
    verificationStatus: 'verified',
    accreditation: 'NABH Accredited & National Quality Assurance Standards (NQAS)',
    departments: ['General Medicine', 'Emergency & Trauma', 'Pediatrics', 'Obstetrics & Gynecology', 'Pharmacy', 'Pathology Lab'],
    distanceKm: 3.1,
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'hosp-2',
    name: 'Sultania Zanana Government Maternity & Child Hospital',
    type: 'Maternity & Child Hospital',
    address: 'Peer Gate Road, Old City',
    area: 'Old City / Royal Market',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    pincode: '462001',
    contactPhone: '+91 755 2540500',
    emergencyNumber: '102 / 0755-2540102',
    ambulanceAvailable: true,
    emergency24x7: true,
    icuBedsAvailable: 14,
    totalBeds: 250,
    verificationStatus: 'verified',
    accreditation: 'State Referral Maternal & Neonatal Centre (LaQshya Certified)',
    departments: ['Maternal Health (ANC/PNC)', 'Neonatal ICU (NICU)', 'Pediatrics', 'Immunization', 'Ultrasound Imaging'],
    distanceKm: 4.8,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'hosp-3',
    name: 'Hamidia District Hospital & Medical Complex',
    type: 'District Hospital',
    address: 'Medical College Campus, Royal Market',
    area: 'Shahjahanabad',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    pincode: '462001',
    contactPhone: '+91 755 2540222',
    emergencyNumber: '108 / 0755-2540108',
    ambulanceAvailable: true,
    emergency24x7: true,
    icuBedsAvailable: 24,
    totalBeds: 850,
    verificationStatus: 'verified',
    accreditation: 'Tertiary Government Teaching Hospital',
    departments: ['Cardiology', 'Emergency & Critical Care', 'Pulmonology', 'Orthopedics', 'Dialysis', 'Blood Bank 24x7', 'Burn Unit'],
    distanceKm: 5.6,
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'hosp-4',
    name: 'Raisen Rural Primary Health Centre (PHC)',
    type: 'Primary Health Centre (PHC)',
    address: 'Berasia Road Cross, Raisen Border',
    area: 'Raisen Rural',
    city: 'Raisen',
    state: 'Madhya Pradesh',
    pincode: '464551',
    contactPhone: '+91 7482 222108',
    emergencyNumber: '108',
    ambulanceAvailable: true,
    emergency24x7: true,
    icuBedsAvailable: 2,
    totalBeds: 30,
    verificationStatus: 'verified',
    accreditation: 'Ayushman Bharat Health & Wellness Centre',
    departments: ['General Outpatient', 'Maternal Health & Deliveries', 'Vaccination Depot', 'Free Essential Drug Store'],
    distanceKm: 28.5,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_PHARMACIES: Pharmacy[] = [
  {
    id: 'pharm-1',
    name: 'Sanjeevani Medicos & Care',
    licenseNumber: 'MP/BPL/2018/RET-88421',
    licenseAuthority: 'Food & Drugs Administration (FDA) Madhya Pradesh',
    ownerName: 'Vikas Agrawal, B.Pharm',
    address: 'Shop 14, Bittan Market, E-5 Arera Colony',
    area: 'Arera Colony',
    city: 'Bhopal',
    phone: '+91 755 2554312',
    timings: '08:00 AM – 11:00 PM (Daily)',
    verificationStatus: 'verified',
    deliveryAvailable: true,
    rating: 4.9,
    distanceKm: 1.2,
    lastStockUpdate: '15 mins ago'
  },
  {
    id: 'pharm-2',
    name: 'Jan Aushadhi Kendra (Pradhan Mantri Scheme)',
    licenseNumber: 'MP/BPL/2020/JAK-00192',
    licenseAuthority: 'Bureau of Pharma PSUs of India (BPPI)',
    ownerName: 'Sunil Sharma, D.Pharm',
    address: 'Near Government Civil Dispensary, MP Nagar Zone I',
    area: 'MP Nagar',
    city: 'Bhopal',
    phone: '+91 755 2441982',
    timings: '09:00 AM – 09:00 PM (Sun Closed)',
    verificationStatus: 'verified',
    deliveryAvailable: false,
    rating: 4.8,
    distanceKm: 2.1,
    lastStockUpdate: '1 hour ago'
  },
  {
    id: 'pharm-3',
    name: 'Apollo Lifeline 24x7 Pharmacy',
    licenseNumber: 'MP/BPL/2016/RET-44120',
    licenseAuthority: 'FDA Madhya Pradesh',
    ownerName: 'Ramesh K. Joshi',
    address: 'Opposite CHC Gate, Karond Bypass',
    area: 'Karond',
    city: 'Bhopal',
    phone: '+91 755 2748899',
    timings: 'Open 24 Hours (Night Emergency Counter)',
    verificationStatus: 'verified',
    deliveryAvailable: true,
    rating: 4.7,
    distanceKm: 3.4,
    lastStockUpdate: '30 mins ago'
  },
  {
    id: 'pharm-4',
    name: 'Sehore Gramin Jan Seva Medicos',
    licenseNumber: 'MP/SEH/2022/RET-11204',
    licenseAuthority: 'FDA Madhya Pradesh',
    ownerName: 'Hemant Verma',
    address: 'Bus Stand Road, Near Mandi Gate',
    area: 'Central Town',
    city: 'Sehore',
    phone: '+91 7562 224411',
    timings: '08:30 AM – 09:30 PM',
    verificationStatus: 'pending',
    deliveryAvailable: false,
    rating: 4.4,
    distanceKm: 31.0,
    lastStockUpdate: 'Yesterday'
  }
];

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: 'med-1',
    name: 'Dolo 650 Tablet',
    genericName: 'Paracetamol 650mg',
    category: 'Antipyretic',
    form: 'Tablet',
    strength: '650 mg',
    manufacturer: 'Micro Labs Ltd',
    unitPrice: 32.50, // strip of 15
    requiresPrescription: false,
    scheduleH: false,
    dosageInstructions: '1 tablet every 6 to 8 hours as needed after meals for fever or mild pain. Do not exceed 4 tablets in 24 hours.',
    description: 'Gold-standard antipyretic and analgesic used to relieve mild-to-moderate fever, headache, body ache, and viral symptoms.'
  },
  {
    id: 'med-2',
    name: 'Augmentin 625 Duo',
    genericName: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    category: 'Antibiotic',
    form: 'Tablet',
    strength: '625 mg',
    manufacturer: 'GlaxoSmithKline (GSK)',
    unitPrice: 185.00, // strip of 10
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet twice daily after meals for 5 to 7 days as strictly directed by doctor. Complete full antibiotic course.',
    description: 'Broad spectrum penicillin-class antibiotic for lower respiratory tract infections, bacterial tonsillitis, sinusitis, and urinary tract infections.'
  },
  {
    id: 'med-3',
    name: 'Azithral 500 Tablet',
    genericName: 'Azithromycin 500mg',
    category: 'Antibiotic',
    form: 'Tablet',
    strength: '500 mg',
    manufacturer: 'Alembic Pharmaceuticals',
    unitPrice: 124.00, // strip of 5
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet once daily 1 hour before or 2 hours after meals for 3 to 5 days under medical advice.',
    description: 'Macrolide antibiotic active against respiratory tract pathogens, throat bacterial infections, and atypical bronchitis.'
  },
  {
    id: 'med-4',
    name: 'ORS Electrolyte Sachet (WHO Formula)',
    genericName: 'Oral Rehydration Salts IP (Sodium, Potassium, Dextrose)',
    category: 'Emergency',
    form: 'Sachet',
    strength: '21.8 g (makes 1 Litre)',
    manufacturer: 'FDC Limited (Electral)',
    unitPrice: 22.00,
    requiresPrescription: false,
    scheduleH: false,
    dosageInstructions: 'Dissolve entire sachet in 1 litre of clean drinking water. Drink in small frequent sips to prevent dehydration.',
    description: 'Essential rehydration formula designed to restore critical fluids and electrolytes lost during diarrhea, vomiting, and heat exhaustion.'
  },
  {
    id: 'med-5',
    name: 'Montair LC Tablet',
    genericName: 'Montelukast (10mg) + Levocetirizine (5mg)',
    category: 'Respiratory',
    form: 'Tablet',
    strength: '10mg + 5mg',
    manufacturer: 'Cipla Ltd',
    unitPrice: 168.00, // strip of 10
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet once daily at bedtime for allergic rhinitis, persistent sneezing, allergic cough or asthma.',
    description: 'Combined leukotriene receptor antagonist and antihistamine providing relief from allergic airway inflammation and runny nose.'
  },
  {
    id: 'med-6',
    name: 'Pantocid 40 Tablet',
    genericName: 'Pantoprazole 40mg',
    category: 'GI & Antacid',
    form: 'Tablet',
    strength: '40 mg',
    manufacturer: 'Sun Pharmaceutical',
    unitPrice: 142.00, // strip of 15
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet daily in the morning 30 minutes before breakfast with a glass of water.',
    description: 'Proton pump inhibitor (PPI) that suppresses stomach acid production for acid reflux, gastritis, and peptic ulcer protection.'
  },
  {
    id: 'med-7',
    name: 'Iron & Folic Acid Tablets (IFA)',
    genericName: 'Dried Ferrous Sulfate 100mg + Folic Acid 0.5mg',
    category: 'Maternal Care',
    form: 'Tablet',
    strength: '100mg + 0.5mg',
    manufacturer: 'Government Medical Supply Depot (GMSD)',
    unitPrice: 18.00, // strip of 30
    requiresPrescription: false,
    scheduleH: false,
    dosageInstructions: '1 tablet daily after food starting from the second trimester throughout pregnancy and 6 months postpartum.',
    description: 'Essential national nutritional supplement for preventing and treating maternal anemia and neural tube defects in infants.'
  },
  {
    id: 'med-8',
    name: 'Glycomet 500 SR Tablet',
    genericName: 'Metformin Hydrochloride 500mg (Sustained Release)',
    category: 'Antidiabetic',
    form: 'Tablet',
    strength: '500 mg SR',
    manufacturer: 'USV Private Ltd',
    unitPrice: 48.00, // strip of 20
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet once or twice daily with dinner or major meals as advised by physician for glycemic control.',
    description: 'First-line biguanide medication for type 2 diabetes mellitus to regulate blood glucose levels.'
  },
  {
    id: 'med-9',
    name: 'Amlokind 5 Tablet',
    genericName: 'Amlodipine Besylate 5mg',
    category: 'Antihypertensive',
    form: 'Tablet',
    strength: '5 mg',
    manufacturer: 'Mankind Pharma',
    unitPrice: 38.00, // strip of 15
    requiresPrescription: true,
    scheduleH: true,
    dosageInstructions: '1 tablet once daily morning or evening consistently at the same time for hypertension management.',
    description: 'Calcium channel blocker used to reduce high blood pressure and prevent cardiovascular complications.'
  },
  {
    id: 'med-10',
    name: 'Ascoril D Plus Cough Syrup',
    genericName: 'Dextromethorphan + Chlorpheniramine + Phenylephrine',
    category: 'Respiratory',
    form: 'Syrup',
    strength: '100 ml',
    manufacturer: 'Glenmark Pharmaceuticals',
    unitPrice: 115.00,
    requiresPrescription: false,
    scheduleH: false,
    dosageInstructions: '5 ml (one teaspoon) two to three times daily for adults with dry irritant cough.',
    description: 'Cough suppressant and nasal decongestant combination for non-productive dry allergic cough.'
  }
];

export const INITIAL_INVENTORY: PharmacyInventoryItem[] = [
  // Sanjeevani Medicos (pharm-1)
  { pharmacyId: 'pharm-1', medicineId: 'med-1', inStock: true, stockQuantity: 180, price: 32.50, lastUpdated: '10 mins ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-2', inStock: true, stockQuantity: 45, price: 185.00, lastUpdated: '15 mins ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-3', inStock: true, stockQuantity: 60, price: 124.00, lastUpdated: '15 mins ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-4', inStock: true, stockQuantity: 240, price: 22.00, lastUpdated: '25 mins ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-5', inStock: true, stockQuantity: 85, price: 168.00, lastUpdated: '15 mins ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-6', inStock: true, stockQuantity: 110, price: 142.00, lastUpdated: '1 hour ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-7', inStock: true, stockQuantity: 300, price: 18.00, lastUpdated: '2 hours ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-8', inStock: true, stockQuantity: 95, price: 48.00, lastUpdated: '3 hours ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-9', inStock: true, stockQuantity: 70, price: 38.00, lastUpdated: '3 hours ago' },
  { pharmacyId: 'pharm-1', medicineId: 'med-10', inStock: true, stockQuantity: 50, price: 115.00, lastUpdated: '1 hour ago' },

  // Jan Aushadhi Kendra (pharm-2)
  { pharmacyId: 'pharm-2', medicineId: 'med-1', inStock: true, stockQuantity: 320, price: 14.00, lastUpdated: '1 hour ago' },
  { pharmacyId: 'pharm-2', medicineId: 'med-2', inStock: true, stockQuantity: 30, price: 65.00, lastUpdated: '1 hour ago' },
  { pharmacyId: 'pharm-2', medicineId: 'med-3', inStock: false, stockQuantity: 0, price: 45.00, lastUpdated: 'Today' },
  { pharmacyId: 'pharm-2', medicineId: 'med-4', inStock: true, stockQuantity: 500, price: 8.50, lastUpdated: '2 hours ago' },
  { pharmacyId: 'pharm-2', medicineId: 'med-7', inStock: true, stockQuantity: 400, price: 7.00, lastUpdated: '1 hour ago' },
  { pharmacyId: 'pharm-2', medicineId: 'med-8', inStock: true, stockQuantity: 150, price: 16.00, lastUpdated: '1 hour ago' },

  // Apollo Lifeline 24x7 (pharm-3)
  { pharmacyId: 'pharm-3', medicineId: 'med-1', inStock: true, stockQuantity: 120, price: 34.00, lastUpdated: '30 mins ago' },
  { pharmacyId: 'pharm-3', medicineId: 'med-2', inStock: true, stockQuantity: 80, price: 188.00, lastUpdated: '30 mins ago' },
  { pharmacyId: 'pharm-3', medicineId: 'med-3', inStock: true, stockQuantity: 40, price: 126.00, lastUpdated: '30 mins ago' },
  { pharmacyId: 'pharm-3', medicineId: 'med-4', inStock: true, stockQuantity: 150, price: 22.00, lastUpdated: '30 mins ago' },
  { pharmacyId: 'pharm-3', medicineId: 'med-5', inStock: true, stockQuantity: 90, price: 170.00, lastUpdated: '30 mins ago' }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    patientId: 'user-patient-1',
    patientName: 'Ananya Sharma',
    patientPhone: '+91 98261 44520',
    doctorId: 'doc-1',
    doctorName: 'Dr. Rajesh Verma',
    doctorSpecialty: 'Internal Medicine / General Physician',
    hospitalName: 'Bhopal Memorial CHC & Apex Clinic',
    appointmentDate: '2026-10-30',
    appointmentTime: '11:00 AM',
    consultationMode: 'in_person',
    reasonForVisit: 'Persistent fever (101°F) with productive dry cough and intense body aches for 3 days.',
    symptomsSummary: 'Fever, cough, weakness, mild throat soreness. Assessed via AI Symptom Assessment.',
    status: 'confirmed',
    createdAt: '2026-10-28 14:20'
  },
  {
    id: 'apt-102',
    patientId: 'user-patient-1',
    patientName: 'Ananya Sharma',
    patientPhone: '+91 98261 44520',
    doctorId: 'doc-2',
    doctorName: 'Dr. Sunita Deshmukh',
    doctorSpecialty: 'Obstetrics & Gynecology (Maternal Health)',
    hospitalName: 'Sultania Zanana Hospital',
    appointmentDate: '2026-11-04',
    appointmentTime: '10:00 AM',
    consultationMode: 'in_person',
    reasonForVisit: '2nd Trimester Antenatal Routine Checkup & Anomaly Scan review.',
    status: 'confirmed',
    createdAt: '2026-10-26 10:15'
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-2024-001',
    prescriptionNumber: 'RX-BPL-2024-8841',
    patientId: 'user-patient-1',
    patientName: 'Ananya Sharma',
    patientAge: 26,
    patientGender: 'Female',
    doctorId: 'doc-1',
    doctorName: 'Dr. Rajesh Verma',
    doctorQualification: 'MBBS, MD (Medicine)',
    doctorRegistrationNumber: 'MPMC/2010/88341',
    clinicHospitalName: 'Bhopal Memorial Community Health Centre',
    date: '2026-10-24',
    diagnosis: 'Acute Broncho-Pharyngeal Upper Respiratory Tract Infection (URTI) with mild dehydration',
    vitals: {
      bloodPressure: '118/76 mmHg',
      temperature: '100.4 °F',
      pulseRate: '84 bpm',
      spo2: '98%'
    },
    medicines: [
      {
        medicineName: 'Augmentin 625 Duo',
        genericName: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
        dosage: '625 mg',
        frequency: '1-0-1 (Twice Daily after meals)',
        duration: '5 Days',
        specialInstructions: 'Complete full course. Do not stop midway even if fever subsides.'
      },
      {
        medicineName: 'Dolo 650 Tablet',
        genericName: 'Paracetamol 650mg',
        dosage: '650 mg',
        frequency: 'SOS (When Temp > 100°F, max 3 times/day)',
        duration: '3 Days',
        specialInstructions: 'Take after eating food with plenty of lukewarm water.'
      },
      {
        medicineName: 'Montair LC Tablet',
        genericName: 'Montelukast (10mg) + Levocetirizine (5mg)',
        dosage: '10mg + 5mg',
        frequency: '0-0-1 (Once daily at bedtime)',
        duration: '5 Days',
        specialInstructions: 'Helps suppress night-time coughing and throat tickle.'
      },
      {
        medicineName: 'ORS Electrolyte Sachet',
        genericName: 'Oral Rehydration Salts IP',
        dosage: '1 Sachet in 1 Litre water',
        frequency: 'Sip throughout the day',
        duration: '3 Days',
        specialInstructions: 'Keep body well hydrated. Rest adequately.'
      }
    ],
    adviceAndDiet: 'Steam inhalation twice daily. Gargle with warm saline water. Drink plenty of warm liquids. Avoid cold refrigerated drinks. Return for review if fever persists beyond 72 hours or breathlessness develops.',
    followUpDate: '2026-10-31',
    status: 'verified',
    source: 'digital_doctor_issued',
    createdAt: '2026-10-24 16:30'
  }
];

export const INITIAL_ORDERS: MedicineOrder[] = [
  {
    id: 'ord-5001',
    orderNumber: 'ORD-RAAH-2026-5001',
    patientId: 'user-patient-1',
    patientName: 'Ananya Sharma',
    patientPhone: '+91 98261 44520',
    deliveryAddress: 'House 42, Near Gayatri Mandir, E-5 Arera Colony, Bhopal',
    deliveryType: 'home_delivery',
    pharmacyId: 'pharm-1',
    pharmacyName: 'Sanjeevani Medicos & Care',
    prescriptionId: 'rx-2024-001',
    prescriptionRequired: true,
    items: [
      {
        medicineId: 'med-2',
        medicineName: 'Augmentin 625 Duo',
        genericName: 'Amoxicillin + Clavulanic Acid',
        quantity: 1,
        unitPrice: 185.00,
        dosage: '1-0-1 for 5 days'
      },
      {
        medicineId: 'med-1',
        medicineName: 'Dolo 650 Tablet',
        genericName: 'Paracetamol 650mg',
        quantity: 1,
        unitPrice: 32.50,
        dosage: 'SOS for fever'
      },
      {
        medicineId: 'med-4',
        medicineName: 'ORS Electrolyte Sachet',
        genericName: 'Oral Rehydration Salts',
        quantity: 3,
        unitPrice: 22.00,
        dosage: '1 sachet / day'
      }
    ],
    subtotal: 283.50,
    deliveryFee: 30.00,
    totalAmount: 313.50,
    status: 'ready_for_pickup',
    createdAt: '2026-10-28 15:45',
    updatedAt: '2026-10-28 16:30',
    pharmacyNotes: 'Prescription verified with Dr. Rajesh Verma. Packed and verified with batch numbers.'
  }
];

export const INITIAL_MATERNAL_RECORD: MaternalHealthRecord = {
  id: 'mch-mat-001',
  patientId: 'user-patient-1',
  motherName: 'Ananya Sharma',
  age: 26,
  bloodGroup: 'B Positive (B+)',
  gravida: 1,
  parity: 0,
  lmpDate: '2026-05-12',
  eddDate: '2027-02-16',
  gestationalAgeWeeks: 24,
  currentTrimester: 2,
  assignedAshaWorker: {
    name: 'Kamla Bai Ahirwar (ASHA Sahayogini)',
    phone: '+91 97531 99801',
    subCentre: 'Shahpura Sub-Centre Ward 48'
  },
  ancVisits: [
    {
      id: 'anc-1',
      visitNumber: 1,
      recommendedWeek: '1st Trimester (Within 12 Weeks)',
      status: 'completed',
      dateCompleted: '2026-07-18',
      hemoglobinLevel: '11.4 g/dL',
      weightKg: 54,
      bp: '114/74',
      notes: 'Registration completed. USG dating confirmed viable intrauterine pregnancy.'
    },
    {
      id: 'anc-2',
      visitNumber: 2,
      recommendedWeek: '14 to 26 Weeks (2nd Trimester)',
      status: 'completed',
      dateCompleted: '2026-09-28',
      hemoglobinLevel: '11.8 g/dL',
      weightKg: 57.5,
      bp: '116/76',
      notes: 'Fetal heartbeat normal (144 bpm). Fundal height corresponds to gestational age.'
    },
    {
      id: 'anc-3',
      visitNumber: 3,
      recommendedWeek: '28 to 34 Weeks (3rd Trimester)',
      status: 'scheduled',
      scheduledDate: '2026-11-20',
      notes: 'Scheduled for growth monitoring & Repeat Hemoglobin check.'
    },
    {
      id: 'anc-4',
      visitNumber: 4,
      recommendedWeek: '36 Weeks till Delivery',
      status: 'scheduled',
      scheduledDate: '2027-01-15',
      notes: 'Birth preparedness and institutional delivery planning.'
    }
  ],
  tetanusInjections: {
    dose1: true,
    dose2: true,
    booster: false
  },
  ironFolicAcidTabletsGiven: 120,
  highRiskFlags: []
};

export const INITIAL_CHILD_RECORD: ChildHealthRecord = {
  id: 'mch-child-001',
  patientId: 'user-patient-1',
  childName: 'Aarav Sharma',
  dob: '2025-06-10',
  gender: 'male',
  birthWeightKg: 3.1,
  currentWeightKg: 9.8,
  assignedAshaWorker: 'Kamla Bai (+91 97531 99801)',
  vaccinations: [
    {
      id: 'vax-1',
      vaccineName: 'BCG (Bacillus Calmette–Guérin)',
      dueAgeText: 'At Birth',
      protectsAgainst: 'Tuberculosis',
      completed: true,
      administeredDate: '2025-06-11',
      administeredAt: 'District Hospital Maternity Ward',
      batchNumber: 'BCG-2025-A11'
    },
    {
      id: 'vax-2',
      vaccineName: 'OPV-0 (Oral Polio Vaccine)',
      dueAgeText: 'At Birth',
      protectsAgainst: 'Poliomyelitis',
      completed: true,
      administeredDate: '2025-06-11',
      administeredAt: 'District Hospital'
    },
    {
      id: 'vax-3',
      vaccineName: 'Hepatitis B (Birth Dose)',
      dueAgeText: 'Within 24 Hours of Birth',
      protectsAgainst: 'Hepatitis B Liver Infection',
      completed: true,
      administeredDate: '2025-06-11'
    },
    {
      id: 'vax-4',
      vaccineName: 'Pentavalent 1 + OPV 1 + Rota 1 + fIPV 1',
      dueAgeText: '6 Weeks',
      protectsAgainst: 'Diphtheria, Pertussis, Tetanus, Hep B, Hib, Diarrhea',
      completed: true,
      administeredDate: '2025-07-24',
      administeredAt: 'Shahpura Urban PHC'
    },
    {
      id: 'vax-5',
      vaccineName: 'Pentavalent 2 + OPV 2 + Rota 2',
      dueAgeText: '10 Weeks',
      protectsAgainst: 'Diphtheria, Pertussis, Tetanus, Hep B, Hib',
      completed: true,
      administeredDate: '2025-08-28',
      administeredAt: 'Shahpura Urban PHC'
    },
    {
      id: 'vax-6',
      vaccineName: 'Pentavalent 3 + OPV 3 + Rota 3 + PCV Booster',
      dueAgeText: '14 Weeks',
      protectsAgainst: 'Pneumonia & Five Life-threatening diseases',
      completed: true,
      administeredDate: '2025-10-02',
      administeredAt: 'Shahpura Urban PHC'
    },
    {
      id: 'vax-7',
      vaccineName: 'MR Dose 1 (Measles-Rubella) + Vitamin A (1st Dose)',
      dueAgeText: '9 to 12 Months',
      protectsAgainst: 'Measles, Rubella & Childhood Blindness',
      completed: true,
      administeredDate: '2026-03-15',
      administeredAt: 'CHC Karond'
    },
    {
      id: 'vax-8',
      vaccineName: 'DPT Booster 1 + MR Dose 2 + OPV Booster',
      dueAgeText: '16 to 24 Months',
      protectsAgainst: 'Diphtheria, Pertussis, Tetanus, Measles booster',
      completed: false,
      administeredAt: 'Upcoming at 16 Months'
    }
  ]
};

export const INITIAL_EMERGENCY_FACILITIES: EmergencyFacility[] = [
  {
    id: 'emg-1',
    name: 'Hamidia Trauma Centre & Emergency Department',
    type: 'Government Super-Specialty Trauma Centre (Level 1)',
    address: 'Sultania Road, Royal Market, Bhopal',
    city: 'Bhopal',
    phone: '+91 755 2540222',
    emergencyHelpline: '108 (Toll Free)',
    distanceKm: 4.8,
    hasTraumaCare24x7: true,
    hasBloodBank: true,
    hasCardiacEmergency: true,
    icuBedsFree: 6,
    burnUnit: true
  },
  {
    id: 'emg-2',
    name: 'AIIMS Bhopal 24x7 Emergency & Critical Care',
    type: 'Central Apex Institute of National Importance',
    address: 'Saket Nagar, AIIMS Campus, Bhopal',
    city: 'Bhopal',
    phone: '+91 755 2672355',
    emergencyHelpline: '108 / 0755-2672000',
    distanceKm: 6.5,
    hasTraumaCare24x7: true,
    hasBloodBank: true,
    hasCardiacEmergency: true,
    icuBedsFree: 9,
    burnUnit: true
  },
  {
    id: 'emg-3',
    name: 'Bhopal Memorial Community Health Centre (CHC)',
    type: 'First Referral Emergency Unit (FRU)',
    address: 'Karond Bypass, Karond',
    city: 'Bhopal',
    phone: '+91 755 2742000',
    emergencyHelpline: '108',
    distanceKm: 3.1,
    hasTraumaCare24x7: true,
    hasBloodBank: false,
    hasCardiacEmergency: false,
    icuBedsFree: 3,
    burnUnit: false
  },
  {
    id: 'emg-4',
    name: 'Sultania Zanana Obstetric Emergency Wing',
    type: 'High Risk Maternal & Neonatal Emergency (24x7)',
    address: 'Peer Gate Road, Old City Bhopal',
    city: 'Bhopal',
    phone: '+91 755 2540500',
    emergencyHelpline: '102 (Janani Express)',
    distanceKm: 4.2,
    hasTraumaCare24x7: false,
    hasBloodBank: true,
    hasCardiacEmergency: false,
    icuBedsFree: 5,
    burnUnit: false
  }
];

export const INITIAL_HEALTH_ALERTS: HealthAlert[] = [
  {
    id: 'alert-01',
    title: 'Advisory: Monsoon Vector-Borne Dengue & Chikungunya Precaution',
    severity: 'warning',
    region: 'Bhopal, Sehore & Raisen Districts',
    category: 'Vector-Borne',
    date: '2026-10-25',
    message: 'Increased seasonal vector density reported in peri-urban and water-stagnant zones. Prompt platelet check advised for high-grade fever with joint pain.',
    advisorySteps: [
      'Empty any stagnant water in coolers, unused tyres, and pots weekly.',
      'Use mosquito repellents and sleep under treated bednets, especially infants and pregnant mothers.',
      'Seek prompt medical assessment at your nearest CHC/PHC for high fever lasting > 48 hours.',
      'Avoid taking over-the-counter painkiller injections without doctor supervision.'
    ],
    issuedBy: 'Directorate of Health Services, Madhya Pradesh',
    active: true
  },
  {
    id: 'alert-02',
    title: 'Maternal Nutrition & Free Iron-Folic Acid Distribution Drive',
    severity: 'info',
    region: 'Madhya Pradesh (Statewide ASHA initiative)',
    category: 'Maternal Advisory',
    date: '2026-10-20',
    message: 'Free 180-day iron and folic acid supplements available for all registered pregnant women at every Anganwadi and PHC under Anemia Mukt Bharat.',
    advisorySteps: [
      'Attend mandatory quarterly Antenatal (ANC) checkups.',
      'Check Hemoglobin levels during every second-trimester visit.',
      'Contact your local ASHA worker Kamla Bai for door-to-door counseling.'
    ],
    issuedBy: 'National Health Mission (NHM) MP',
    active: true
  },
  {
    id: 'alert-03',
    title: 'Emergency Advisory: High Contamination in Rural Handpumps post-rains',
    severity: 'critical',
    region: 'Sehore & Raisen Rural Blocks',
    category: 'Epidemic',
    date: '2026-10-27',
    message: 'Acute gastroenteritis cases reported in two rural blocks. Boil all drinking water for minimum 10 minutes or use halogen tablets before consumption.',
    advisorySteps: [
      'Drink only boiled or chlorinated water.',
      'Administer ORS immediately upon onset of loose stools or vomiting.',
      'Visit nearest PHC if severe weakness or dehydration signs occur in children.'
    ],
    issuedBy: 'District Health Officer, Bhopal Division',
    active: true
  }
];

export const INITIAL_VERIFICATION_APPLICATIONS: ProviderVerificationApplication[] = [
  {
    id: 'app-doc-101',
    providerType: 'doctor',
    applicantName: 'Dr. Manoj Patel',
    registrationNumber: 'MPMC/2017/63214',
    authority: 'Madhya Pradesh Medical Council',
    qualificationOrLicense: 'MBBS, Fellowship in Rural Healthcare (CMC Vellore)',
    address: 'Station Road, Sehore, Madhya Pradesh',
    city: 'Sehore',
    contactEmail: 'dr.manoj.patel@ruralhealth.org',
    contactPhone: '+91 98930 11994',
    submittedAt: '2026-10-22',
    status: 'pending',
    documents: [
      {
        docType: 'Medical Council Registration Certificate',
        fileName: 'MPMC_Registration_ManojPatel.pdf',
        fileSize: '1.4 MB',
        url: '#'
      },
      {
        docType: 'MBBS Degree Certificate',
        fileName: 'MBBS_Degree_CMC.pdf',
        fileSize: '2.1 MB',
        url: '#'
      },
      {
        docType: 'Government Identity Proof',
        fileName: 'Aadhaar_Doc_Verified.pdf',
        fileSize: '820 KB',
        url: '#'
      }
    ]
  },
  {
    id: 'app-pharm-102',
    providerType: 'pharmacy',
    applicantName: 'Sehore Gramin Jan Seva Medicos',
    registrationNumber: 'MP/SEH/2022/RET-11204',
    authority: 'Food & Drugs Administration (FDA) MP',
    qualificationOrLicense: 'Retail Drug License (Form 20 & Form 21)',
    address: 'Bus Stand Road, Near Mandi Gate, Sehore',
    city: 'Sehore',
    contactEmail: 'jansevamedicos@gmail.com',
    contactPhone: '+91 7562 224411',
    submittedAt: '2026-10-24',
    status: 'pending',
    documents: [
      {
        docType: 'Retail Drug License Form 20/21',
        fileName: 'FDA_Drug_License_2022.pdf',
        fileSize: '1.8 MB',
        url: '#'
      },
      {
        docType: 'Registered Pharmacist Certificate',
        fileName: 'Pharmacist_Hemant_Verma.pdf',
        fileSize: '1.1 MB',
        url: '#'
      }
    ]
  },
  {
    id: 'app-hosp-103',
    providerType: 'hospital',
    applicantName: 'Sanjeevani Rural Care Maternity Clinic',
    registrationNumber: 'MP/NURSING/2023/5541',
    authority: 'Directorate of Health Services, MP Nursing Homes Act',
    qualificationOrLicense: 'Clinical Establishment Act Level-2 Facility',
    address: 'Main Market Road, Raisen Rural',
    city: 'Raisen',
    contactEmail: 'director@sanjeevaniruralcare.org',
    contactPhone: '+91 7482 229100',
    submittedAt: '2026-10-26',
    status: 'pending',
    documents: [
      {
        docType: 'Clinical Establishment Registration',
        fileName: 'Clinical_Establishment_Reg.pdf',
        fileSize: '3.2 MB',
        url: '#'
      },
      {
        docType: 'Pollution Control & Bio-Medical Waste Clearance',
        fileName: 'BMW_Clearance_MPPCB.pdf',
        fileSize: '1.5 MB',
        url: '#'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    recipientUserId: 'user-patient-1',
    recipientRole: 'patient' as const,
    title: 'Prescription Ready in Vault',
    message: 'Dr. Rajesh Verma has issued a digital prescription for your recent consultation (RX-BPL-2024-8841).',
    type: 'prescription' as const,
    linkToModule: 'prescriptions',
    timestamp: '2 hours ago',
    isRead: false
  },
  {
    id: 'notif-2',
    recipientUserId: 'user-patient-1',
    recipientRole: 'patient' as const,
    title: 'Medicine Order Packed',
    message: 'Sanjeevani Medicos has marked Order #ORD-RAAH-2026-5001 as Ready for Pickup.',
    type: 'order' as const,
    linkToModule: 'medicines',
    timestamp: '45 mins ago',
    isRead: false
  },
  {
    id: 'notif-3',
    recipientUserId: 'user-patient-1',
    recipientRole: 'patient' as const,
    title: 'Upcoming Antenatal Checkup',
    message: 'Reminder: 2nd Trimester ANC Checkup scheduled with Dr. Sunita Deshmukh on Nov 4.',
    type: 'appointment' as const,
    linkToModule: 'maternal-child',
    timestamp: '1 day ago',
    isRead: true
  }
];

export const INITIAL_PATIENT_MEDICAL_HISTORY: PatientMedicalHistory = {
  patientId: 'user-patient-1',
  age: 26,
  gender: 'female',
  bloodGroup: 'B Positive (B+)',
  allergies: ['Sulfa Drugs (Rash/Anaphylaxis risk)', 'Aspirin (Bronchospasm sensitivity)'],
  emergencyContact: {
    name: 'Rohan Sharma',
    relation: 'Spouse',
    phone: '+91 98261 44521'
  },
  lastVitals: {
    bloodPressure: '126/82 mmHg',
    spo2: '95%',
    pulseRate: '92 bpm',
    temperature: '100.4 °F',
    recordedAt: '2026-10-24 (Clinic Checkup)'
  },
  activeConditionId: 'cond-resp-1',
  seriousConditions: [
    {
      id: 'cond-resp-1',
      conditionName: 'Severe Persistent Bronchial Asthma & Recurrent Respiratory Distress',
      icdCode: 'J45.5',
      severity: 'Critical',
      diagnosedDate: '2024-08-14',
      recommendedSpecialty: 'Pulmonology & Chest Medicine',
      primaryDoctorId: 'doc-4',
      emergencyHospitalId: 'hosp-3',
      clinicalSummary: 'History of acute broncho-spasm exacerbations with SpO2 drops below 94% during viral URTI episodes. Requires immediate bronchodilator/oxygen assessment if breathless.',
      currentMedications: ['Montair LC (Montelukast + Levocetirizine)', 'Salbutamol Rescue Inhaler PRN', 'Augmentin 625 (Recent URTI course)'],
      warningProtocol: 'Do not delay evaluation if patient cannot speak complete sentences or SpO2 < 93%. Connect directly with Pulmonology / Emergency oxygen support.'
    },
    {
      id: 'cond-card-2',
      conditionName: 'Paroxysmal Supraventricular Tachycardia (PSVT) & Hypertensive Spikes',
      icdCode: 'I47.1',
      severity: 'Critical',
      diagnosedDate: '2025-02-09',
      recommendedSpecialty: 'Cardiology & Emergency Critical Care',
      primaryDoctorId: 'doc-5',
      emergencyHospitalId: 'hosp-3',
      clinicalSummary: 'Documented episodes of sudden rapid heart rate (>150 bpm), dizziness, and chest tightness. Requires urgent ECG triage and Cardiology consult.',
      currentMedications: ['Metoprolol Succinate 25mg (SOS/Prophylaxis)'],
      warningProtocol: 'Keep patient seated or semi-reclined. Immediate Cardiology tele-assessment and 108 cardiac ambulance standby if chest pain persists.'
    },
    {
      id: 'cond-mat-3',
      conditionName: 'High-Risk 2nd Trimester Pregnancy (24 Wks) with Borderline Anemia & BP Watch',
      icdCode: 'O13.2',
      severity: 'High-Risk Chronic',
      diagnosedDate: '2026-07-18',
      recommendedSpecialty: 'Obstetrics & Gynecology (Maternal Health)',
      primaryDoctorId: 'doc-2',
      emergencyHospitalId: 'hosp-2',
      clinicalSummary: 'Registered 24-week ANC pregnancy linked with ASHA Kamla Bai. Any severe headache, blurred vision, bleeding, or reduced fetal movement requires immediate OBG + 102 Janani service.',
      currentMedications: ['Iron & Folic Acid (IFA) Daily', 'Calcium + Vitamin D3'],
      warningProtocol: 'Direct escalation to Sultania Zanana Obstetric Emergency Wing & Dr. Sunita Deshmukh.'
    },
    {
      id: 'cond-gen-4',
      conditionName: 'Acute Febrile Illness & Severe Dehydration Vulnerability',
      icdCode: 'R50.9',
      severity: 'Moderate Chronic',
      diagnosedDate: '2026-10-24',
      recommendedSpecialty: 'Internal Medicine / General Physician',
      primaryDoctorId: 'doc-1',
      emergencyHospitalId: 'hosp-1',
      clinicalSummary: 'Prior episode of high-grade infectious fever with dehydration under Dr. Rajesh Verma (RX-BPL-2024-8841).',
      currentMedications: ['Dolo 650 SOS', 'ORS Electrolyte Solution'],
      warningProtocol: 'Immediate Internal Medicine review and IV fluid triage if unable to retain oral fluids.'
    }
  ]
};
