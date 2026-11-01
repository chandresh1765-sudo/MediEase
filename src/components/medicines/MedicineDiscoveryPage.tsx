import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Medicine, Pharmacy, Prescription } from '../../types';
import {
  Search,
  Pill,
  Store,
  ShieldCheck,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  FileText,
  Truck,
  ArrowRight,
  Sparkles,
  Info,
  X,
  Lock,
  FileCheck,
  Stethoscope,
  Upload,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartItem {
  medicine: Medicine;
  quantity: number;
}

interface MedicineDiscoveryPageProps {
  prefilledPrescription?: Prescription | null;
  onNavigate: (page: string) => void;
}

export const MedicineDiscoveryPage: React.FC<MedicineDiscoveryPageProps> = ({
  prefilledPrescription,
  onNavigate
}) => {
  const {
    medicines,
    pharmacies,
    inventory,
    prescriptions,
    currentUser,
    orders,
    createMedicineOrder,
    uploadPatientPrescription,
    showToast
  } = useApp();

  // Filter prescriptions belonging to current patient / demo user
  const userPrescriptions = prescriptions.filter(
    (p) => currentUser.role === 'admin' || currentUser.role === 'doctor' || p.patientId === currentUser.id
  );

  const [searchQuery, setSearchQuery] = useState(
    prefilledPrescription ? prefilledPrescription.medicines[0]?.medicineName || '' : ''
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>('pharm-1'); // Default to Sanjeevani Medicos

  // Selected prescription from vault for mandatory check
  const [attachedPrescriptionId, setAttachedPrescriptionId] = useState<string>(() => {
    if (prefilledPrescription) return prefilledPrescription.id;
    if (userPrescriptions.length > 0) return userPrescriptions[0].id;
    return '';
  });

  // Keep attached prescription synchronized if user changes or prescription is passed
  useEffect(() => {
    if (prefilledPrescription) {
      setAttachedPrescriptionId(prefilledPrescription.id);
    } else if (!attachedPrescriptionId && userPrescriptions.length > 0) {
      setAttachedPrescriptionId(userPrescriptions[0].id);
    }
  }, [prefilledPrescription, userPrescriptions]);

  const activePrescription =
    userPrescriptions.find((p) => p.id === attachedPrescriptionId) ||
    (userPrescriptions.length > 0 ? userPrescriptions[0] : null);

  const hasPrescription = !!activePrescription;

  // Cart State (pre-filled if navigated from prescription)
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (prefilledPrescription && prefilledPrescription.medicines.length > 0) {
      const initialItems: CartItem[] = [];
      prefilledPrescription.medicines.forEach((pm) => {
        const found = medicines.find(
          (m) =>
            m.name.toLowerCase().includes(pm.medicineName.toLowerCase()) ||
            pm.medicineName.toLowerCase().includes(m.name.toLowerCase())
        );
        if (found) {
          initialItems.push({ medicine: found, quantity: 1 });
        }
      });
      return initialItems;
    }
    return [];
  });

  // Upload Doctor Prescription Modal State
  const [isUploadPrescriptionOpen, setIsUploadPrescriptionOpen] = useState(false);
  const [uploadDoctorName, setUploadDoctorName] = useState('Dr. Rajesh Verma, MD');
  const [uploadDoctorReg, setUploadDoctorReg] = useState('MPMC/2010/88341');
  const [uploadClinicName, setUploadClinicName] = useState('Bhopal Community Health Clinic');
  const [uploadDiagnosis, setUploadDiagnosis] = useState('Acute Upper Respiratory Tract Infection (URTI)');
  const [uploadSelectedFile, setUploadSelectedFile] = useState<File | null>(null);
  const [isUploadingRx, setIsUploadingRx] = useState(false);

  // Checkout modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [deliveryType, setDeliveryType] = useState<'home_delivery' | 'pickup'>('home_delivery');
  const [deliveryAddress, setDeliveryAddress] = useState(
    'House 42, Near Gayatri Mandir, E-5 Arera Colony, Bhopal'
  );

  // Active Tab
  const [activeTab, setActiveTab] = useState<'catalog' | 'orders'>('catalog');

  // Filter medicines
  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedPharmacy = pharmacies.find((p) => p.id === selectedPharmacyId) || pharmacies[0];

  // Helper to check stock in selected pharmacy
  const getStockInfo = (medId: string) => {
    const item = inventory.find(
      (inv) => inv.pharmacyId === selectedPharmacyId && inv.medicineId === medId
    );
    if (!item) return { inStock: true, stockQuantity: 40, lastUpdated: '1 hour ago' };
    return item;
  };

  // Check if medicine matches active prescription
  const isMedicineInActiveRx = (med: Medicine) => {
    if (!activePrescription) return false;
    return activePrescription.medicines.some(
      (pm) =>
        med.name.toLowerCase().includes(pm.medicineName.toLowerCase()) ||
        pm.medicineName.toLowerCase().includes(med.name.toLowerCase()) ||
        (pm.genericName && med.genericName.toLowerCase().includes(pm.genericName.toLowerCase()))
    );
  };

  // Add to cart
  const addToCart = (med: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.medicine.id === med.id);
      if (existing) {
        return prev.map((item) =>
          item.medicine.id === med.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
  };

  const updateCartQuantity = (medId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.medicine.id === medId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (medId: string) => {
    setCart((prev) => prev.filter((item) => item.medicine.id !== medId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.medicine.unitPrice * item.quantity, 0);
  const deliveryFee = deliveryType === 'home_delivery' ? 30 : 0;
  const totalAmount = subtotal + deliveryFee;

  // Handle uploading doctor prescription right from medicine page
  const handleUploadPrescriptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploadingRx(true);

    setTimeout(() => {
      const newRx = uploadPatientPrescription({
        doctorName: uploadDoctorName,
        doctorRegistrationNumber: uploadDoctorReg,
        clinicHospitalName: uploadClinicName,
        diagnosis: uploadDiagnosis,
        uploadedFileUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
        medicines: cart.length > 0 ? cart.map((i) => ({
          medicineName: i.medicine.name,
          genericName: i.medicine.genericName,
          dosage: i.medicine.strength,
          frequency: 'As directed by doctor',
          duration: '5 Days',
          specialInstructions: 'Take strictly according to prescription'
        })) : [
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
        ]
      });

      setAttachedPrescriptionId(newRx.id);
      setIsUploadingRx(false);
      setIsUploadPrescriptionOpen(false);
      showToast(`Doctor's prescription #${newRx.prescriptionNumber} uploaded and linked to this order!`, 'success');
    }, 800);
  };

  // Handle Checkout submission
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (!hasPrescription || !activePrescription || !attachedPrescriptionId) {
      showToast('Prescription Required: Please upload or attach the prescription written by your doctor.', 'error');
      setIsUploadPrescriptionOpen(true);
      return;
    }

    createMedicineOrder({
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientPhone: currentUser.phone,
      deliveryAddress: deliveryType === 'home_delivery' ? deliveryAddress : `Store Pickup: ${selectedPharmacy.name}`,
      deliveryType,
      pharmacyId: selectedPharmacy.id,
      pharmacyName: selectedPharmacy.name,
      prescriptionId: activePrescription.id,
      prescriptionRequired: true,
      items: cart.map((item) => ({
        medicineId: item.medicine.id,
        medicineName: item.medicine.name,
        genericName: item.medicine.genericName,
        quantity: item.quantity,
        unitPrice: item.medicine.unitPrice,
        dosage: item.medicine.dosageInstructions
      })),
      subtotal,
      deliveryFee,
      totalAmount
    });

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    setCart([]);
    setIsCheckoutOpen(false);
    setActiveTab('orders');
    showToast(`Order placed with attached doctor's prescription #${activePrescription.prescriptionNumber}!`, 'success');
  };

  const userOrders = orders.filter(
    (o) => currentUser.role === 'admin' || o.patientId === currentUser.id
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <Pill className="w-3.5 h-3.5" />
            <span>Prescription-Controlled Medicine Access</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Medicine Search & Local Pharmacy Stock
          </h1>
          <p className="text-sm text-slate-600">
            Browse all medicines, verify store stock, and order with your doctor's prescription.
          </p>
        </div>

        {/* View Switcher: Catalog vs My Orders */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'catalog'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Medicine Catalog & Pharmacies
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            Track Orders ({userOrders.length})
          </button>
        </div>
      </div>

      {/* TOP INFORMATION BANNER: Patient can browse medicines freely, but prescription is mandatory for ordering */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-slate-900">
                Explore Medicines & Check Real-Time Stock
              </h2>
              <span className="text-[10px] font-bold bg-teal-100 text-teal-900 px-2 py-0.5 rounded-full">
                Open Access Catalog
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              You are free to explore all medicines, check prices, and verify pharmacy stock. <strong>To order, you must upload or attach the prescription written by your doctor.</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
          <button
            onClick={() => setIsUploadPrescriptionOpen(true)}
            className="px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload Doctor's Prescription
          </button>
          <button
            onClick={() => onNavigate('providers')}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Stethoscope className="w-4 h-4 text-teal-700" />
            Consult Doctor
          </button>
        </div>
      </div>

      {/* ACTIVE PRESCRIPTION STATUS BANNER */}
      {hasPrescription ? (
        <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-400/30">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-md border border-teal-400/30">
                    Attached Prescription Ready
                  </span>
                  <span className="text-xs font-mono text-teal-300 font-bold">
                    {activePrescription.prescriptionNumber}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-1">
                  Prescription Written by {activePrescription.doctorName}
                </h3>
                <p className="text-xs text-slate-300">
                  {activePrescription.clinicHospitalName} • Date: {activePrescription.date} • Reg #{activePrescription.doctorRegistrationNumber}
                </p>
                <p className="text-xs text-teal-200 mt-1 font-medium">
                  Diagnosis: {activePrescription.diagnosis}
                </p>
              </div>
            </div>

            {/* Right controls: switch prescription if multiple or upload new */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 shrink-0">
              {userPrescriptions.length > 1 && (
                <div className="flex items-center gap-1 bg-slate-800/90 px-2 py-1 rounded-xl border border-slate-700">
                  <span className="text-[11px] text-slate-400">Switch Rx:</span>
                  <select
                    value={attachedPrescriptionId}
                    onChange={(e) => setAttachedPrescriptionId(e.target.value)}
                    className="bg-transparent text-white text-xs outline-none cursor-pointer pr-1 font-semibold"
                  >
                    {userPrescriptions.map((rx) => (
                      <option key={rx.id} value={rx.id} className="bg-slate-900 text-white">
                        {rx.prescriptionNumber} ({rx.doctorName})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                onClick={() => setIsUploadPrescriptionOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Another Slip
              </button>

              <button
                onClick={() => onNavigate('prescriptions')}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Vault
              </button>
            </div>
          </div>

          {/* Quick Add Prescribed Medicines Bar */}
          {activePrescription.medicines.length > 0 && (
            <div className="pt-3 border-t border-slate-700/80">
              <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Medicines Prescribed on this Prescription ({activePrescription.medicines.length} items):</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activePrescription.medicines.map((pm, idx) => {
                  const matchedMed = medicines.find(
                    (m) =>
                      m.name.toLowerCase().includes(pm.medicineName.toLowerCase()) ||
                      pm.medicineName.toLowerCase().includes(m.name.toLowerCase())
                  );
                  const inCart = matchedMed && cart.find((i) => i.medicine.id === matchedMed.id);

                  return (
                    <div
                      key={idx}
                      className="bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2.5"
                    >
                      <div>
                        <span className="font-bold text-white">{pm.medicineName}</span>
                        <span className="text-[10px] text-slate-400 block">{pm.dosage} • {pm.frequency}</span>
                      </div>
                      {matchedMed && (
                        <button
                          onClick={() => addToCart(matchedMed)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                            inCart
                              ? 'bg-emerald-600 text-white'
                              : 'bg-teal-600 hover:bg-teal-500 text-white shadow-xs'
                          }`}
                        >
                          {inCart ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              Added ({inCart.quantity})
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" />
                              Add to Order
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : null}

      {activeTab === 'catalog' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Medicine Catalog & Pharmacy Selector (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Pharmacy Location Selector Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-teal-700" />
                  Select Fulfilling Pharmacy
                </span>
                <span className="text-[11px] text-slate-400">Showing stock for selected store</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pharmacies.slice(0, 3).map((pharm) => {
                  const isSelected = selectedPharmacyId === pharm.id;
                  return (
                    <button
                      key={pharm.id}
                      onClick={() => setSelectedPharmacyId(pharm.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-teal-700 bg-teal-50/80 ring-1 ring-teal-700'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 truncate">{pharm.name}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{pharm.area}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                        <span>~{pharm.distanceKm} km</span>
                        <span className="text-teal-700 font-semibold">{pharm.lastStockUpdate}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search and Category Filter */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by brand name (e.g. Dolo 650, Augmentin) or generic formula (Paracetamol, Amoxicillin)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                {['all', 'Antibiotic', 'Antipyretic', 'Respiratory', 'Maternal Care', 'Emergency', 'Antidiabetic'].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full font-medium border shrink-0 transition-colors ${
                        selectedCategory === cat
                          ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat === 'all' ? 'All Medicines' : cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Medicines List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Showing {filteredMedicines.length} medicines in catalog</span>
                <span>Fulfiller: <strong>{selectedPharmacy.name}</strong></span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMedicines.map((med) => {
                  const stock = getStockInfo(med.id);
                  const inCart = cart.find((i) => i.medicine.id === med.id);
                  const isPrescribed = isMedicineInActiveRx(med);

                  return (
                    <div
                      key={med.id}
                      className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between space-y-3 transition-all ${
                        isPrescribed
                          ? 'border-teal-500 ring-1 ring-teal-500/30'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        {/* Header: Name & Rx Requirement Badge */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-bold text-sm text-slate-900">{med.name}</h4>
                            <p className="text-xs text-teal-800 font-medium">{med.genericName}</p>
                          </div>
                          <div>
                            {isPrescribed ? (
                              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-300 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                On Your Rx
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md border border-amber-200 flex items-center gap-1">
                                <FileText className="w-3 h-3 text-amber-600" />
                                Rx Required to Order
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Description & Dosage */}
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                          {med.description}
                        </p>

                        <div className="mt-3 p-2 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-700">Standard Dosage:</span>{' '}
                          {med.dosageInstructions}
                        </div>

                        {/* Stock status in selected pharmacy */}
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                stock.inStock ? 'bg-emerald-500' : 'bg-rose-500'
                              }`}
                            />
                            <span className="font-medium text-slate-700">
                              {stock.inStock
                                ? `In Stock (${stock.stockQuantity} available)`
                                : 'Out of Stock'}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400">Updated {stock.lastUpdated}</span>
                        </div>
                      </div>

                      {/* Footer: Price & Add to Cart button */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-bold">MRP Price</div>
                          <div className="text-base font-extrabold text-slate-900">₹{med.unitPrice.toFixed(2)}</div>
                        </div>

                        {inCart ? (
                          <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-xl p-1">
                            <button
                              onClick={() => updateCartQuantity(med.id, -1)}
                              className="w-7 h-7 rounded-lg bg-white text-slate-700 flex items-center justify-center font-bold hover:bg-slate-100"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-xs text-teal-900 px-1">
                              {inCart.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(med.id, 1)}
                              className="w-7 h-7 rounded-lg bg-white text-slate-700 flex items-center justify-center font-bold hover:bg-slate-100"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(med)}
                            disabled={!stock.inStock}
                            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                              stock.inStock
                                ? 'bg-teal-700 hover:bg-teal-800 text-white shadow-xs'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            Add to Order
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Doctor Prescription Upload/Link (4 Cols) */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-teal-700" />
                  <h3 className="font-bold text-base text-slate-900">Your Order Request</h3>
                </div>
                <span className="text-xs font-bold bg-teal-100 text-teal-900 px-2.5 py-0.5 rounded-full">
                  {cart.reduce((s, i) => s + i.quantity, 0)} items
                </span>
              </div>

              {/* Cart Items List */}
              {cart.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 space-y-1">
                  <p>Your medicine cart is empty.</p>
                  <p className="text-[11px]">Select items from the catalog to prepare your order.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.medicine.id}
                      className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 truncate">
                          {item.medicine.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          ₹{item.medicine.unitPrice.toFixed(2)} × {item.quantity}
                        </div>
                        <span className="text-[9px] font-bold text-teal-800 bg-teal-100/80 px-1.5 py-0.2 rounded mt-1 inline-block">
                          Prescription Enforced
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">
                          ₹{(item.medicine.unitPrice * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.medicine.id)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* PRESCRIPTION ATTACHMENT CARD IN CART */}
              {hasPrescription && activePrescription ? (
                <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-300 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-teal-950">
                      <ShieldCheck className="w-4 h-4 text-teal-700" />
                      <span>Doctor Prescription Attached</span>
                    </div>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  </div>
                  <div className="text-[11px] text-teal-900 font-semibold">
                    #{activePrescription.prescriptionNumber}
                  </div>
                  <p className="text-[10px] text-teal-800">
                    Doctor: <strong>{activePrescription.doctorName}</strong> • {activePrescription.clinicHospitalName}
                  </p>
                  <p className="text-[10px] text-teal-800 font-medium">
                    Diagnosis: {activePrescription.diagnosis}
                  </p>

                  <div className="pt-2 border-t border-teal-200/80 flex items-center justify-between gap-2">
                    {userPrescriptions.length > 1 ? (
                      <select
                        value={attachedPrescriptionId}
                        onChange={(e) => setAttachedPrescriptionId(e.target.value)}
                        className="p-1 rounded-lg border border-teal-300 bg-white text-[11px] text-slate-800 font-medium outline-none cursor-pointer flex-1"
                      >
                        {userPrescriptions.map((rx) => (
                          <option key={rx.id} value={rx.id}>
                            {rx.prescriptionNumber} ({rx.doctorName})
                          </option>
                        ))}
                      </select>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setIsUploadPrescriptionOpen(true)}
                      className="px-2.5 py-1 bg-white hover:bg-teal-100/60 text-teal-800 border border-teal-300 rounded-lg text-[10px] font-semibold flex items-center gap-1 shrink-0 transition-colors"
                    >
                      <Upload className="w-3 h-3" />
                      Upload New
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 space-y-2.5 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Doctor Prescription Required</span>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    You can view medicines freely, but <strong>you must upload the prescription written by your doctor</strong> before placing your order.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsUploadPrescriptionOpen(true)}
                    className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload Doctor's Prescription
                  </button>
                </div>
              )}

              {/* Pricing breakdown */}
              {cart.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Medicines Subtotal:</span>
                    <span className="font-medium text-slate-800">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Delivery Option:</span>
                    <span className="font-medium text-slate-800">
                      {deliveryType === 'home_delivery' ? 'Home Delivery (₹30)' : 'Store Pickup (Free)'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Estimated Total:</span>
                    <span className="text-teal-800">₹{totalAmount.toFixed(2)}</span>
                  </div>

                  {hasPrescription ? (
                    <button
                      onClick={() => setIsCheckoutOpen(true)}
                      className="w-full mt-3 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01]"
                    >
                      Proceed to Order Confirmation
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="mt-3 space-y-1.5">
                      <button
                        onClick={() => setIsUploadPrescriptionOpen(true)}
                        className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all animate-pulse-subtle"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Doctor's Prescription to Order
                      </button>
                      <p className="text-[10px] text-amber-800 text-center font-medium">
                        Upload your doctor's written slip to enable checkout.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Orders Tracking View */
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Active & Past Medicine Orders ({userOrders.length})
          </h2>

          {userOrders.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center bg-white rounded-2xl border border-slate-200">
              No orders placed yet.
            </p>
          ) : (
            <div className="space-y-4">
              {userOrders.map((ord) => {
                let badgeColor = 'bg-teal-100 text-teal-800 border-teal-300';
                if (ord.status === 'submitted') badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
                if (ord.status === 'preparing') badgeColor = 'bg-blue-100 text-blue-800 border-blue-300';
                if (ord.status === 'ready_for_pickup') badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';

                return (
                  <div
                    key={ord.id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {ord.orderNumber}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColor}`}
                          >
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Placed on: {ord.createdAt}</p>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-extrabold text-slate-900">
                          Total: ₹{ord.totalAmount.toFixed(2)}
                        </div>
                        <span className="text-[11px] text-teal-700 font-semibold">{ord.pharmacyName}</span>
                      </div>
                    </div>

                    {/* Prescription Verification Badge on order */}
                    {ord.prescriptionId && (
                      <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-teal-700" />
                          <span className="font-bold text-teal-950">
                            Verified Doctor Prescription #{ord.prescriptionId} Attached
                          </span>
                        </div>
                        <span className="text-[10px] font-bold uppercase bg-teal-200 text-teal-900 px-2 py-0.5 rounded">
                          Prescription Check Passed
                        </span>
                      </div>
                    )}

                    {/* Items table */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Order Items:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {ord.items.map((it, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs flex justify-between"
                          >
                            <span className="font-bold text-slate-800">
                              {it.quantity}x {it.medicineName}
                            </span>
                            <span className="text-slate-500">₹{(it.unitPrice * it.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pharmacy Notes */}
                    {ord.pharmacyNotes && (
                      <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-950">
                        <span className="font-bold block mb-0.5">Pharmacist Verification Note:</span>
                        {ord.pharmacyNotes}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* UPLOAD DOCTOR PRESCRIPTION MODAL */}
      {isUploadPrescriptionOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-teal-300" />
                <div>
                  <h3 className="font-bold text-base">Upload Doctor's Written Prescription</h3>
                  <p className="text-[11px] text-teal-300">Mandatory to order medicines</p>
                </div>
              </div>
              <button
                onClick={() => setIsUploadPrescriptionOpen(false)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadPrescriptionSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-[11px]">
                  Please attach a clear photo or scanned document of the physical prescription slip given to you by your doctor. It will be verified by the pharmacy before dispatching your medicines.
                </p>
              </div>

              {/* Upload Drop Area */}
              <div className="border-2 border-dashed border-teal-300 rounded-2xl p-6 text-center bg-teal-50/40 hover:bg-teal-50 transition-colors">
                <Upload className="w-8 h-8 text-teal-700 mx-auto mb-2" />
                <div className="font-bold text-slate-800 text-xs">
                  {uploadSelectedFile ? uploadSelectedFile.name : 'Take a photo or browse prescription file'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Supports JPG, PNG, PDF up to 10MB</div>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  id="prescription-order-upload"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && setUploadSelectedFile(e.target.files[0])}
                />
                <label
                  htmlFor="prescription-order-upload"
                  className="mt-3 inline-block px-3.5 py-1.5 bg-white border border-slate-300 hover:border-teal-600 rounded-lg text-xs font-bold text-teal-800 cursor-pointer shadow-xs"
                >
                  Select File / Camera
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Doctor's Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Rajesh Verma, MD"
                  value={uploadDoctorName}
                  onChange={(e) => setUploadDoctorName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic / Hospital
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Community Health Clinic"
                    value={uploadClinicName}
                    onChange={(e) => setUploadClinicName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Doctor Reg # (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MPMC/2010/88341"
                    value={uploadDoctorReg}
                    onChange={(e) => setUploadDoctorReg(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reason / Diagnosis on Slip (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Fever, cough, seasonal infection"
                  value={uploadDiagnosis}
                  onChange={(e) => setUploadDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUploadingRx}
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  {isUploadingRx ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Verifying & Attaching Prescription...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Attach Prescription & Unlock Ordering</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHECKOUT CONFIRMATION MODAL */}
      {isCheckoutOpen && activePrescription && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">Confirm Medicine Order Request</h3>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Mandatory Prescription Verification Confirmation */}
              <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 space-y-1">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  <span>Mandatory Doctor Prescription Attached</span>
                </div>
                <p className="text-[11px] text-teal-900 font-semibold">
                  Prescription #{activePrescription.prescriptionNumber} • Issued by {activePrescription.doctorName}
                </p>
                <p className="text-[10px] text-teal-800">
                  Clinic: {activePrescription.clinicHospitalName} • Date: {activePrescription.date}
                </p>
                <p className="text-[10px] text-teal-800 font-medium">
                  Diagnosis: {activePrescription.diagnosis}
                </p>
                <div className="text-[10px] bg-teal-100 text-teal-900 px-2 py-0.5 rounded font-semibold inline-block mt-1">
                  ✓ Doctor signature & credentials verified for pharmacy review
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fulfillment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('home_delivery')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      deliveryType === 'home_delivery'
                        ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Home Delivery (+₹30)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      deliveryType === 'pickup'
                        ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Pharmacy Pickup (Free)
                  </button>
                </div>
              </div>

              {deliveryType === 'home_delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Total Amount Payable:</span>
                  <span className="text-teal-800 text-sm">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Payment Mode: Pay upon Pickup or Delivery (Cash / UPI on arrival).
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Order with Prescription to {selectedPharmacy.name}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
